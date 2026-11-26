"""
simulator/sensors/accel_sensor.py
-----------------------------------
Standalone wrist accelerometer for personas without an IMU posture sensor.

Produces:
  - accel_magnitude (g) — ~1.0 at rest (gravity), higher with movement

Worker personas get accel_magnitude as a by-product of IMUSensor. Healthcare
wearables have no posture angle, so this sensor publishes it directly. It feeds
the movement-aware fusion rules in config/cloud_rules.yaml (e.g. tachycardia
while inactive), the same way the real wrist unit's accelerometer does.
"""

from __future__ import annotations

from simulator.core.condition_mapper import ConditionMapper, SensorParams
from simulator.engine.noise import create_noise_model, NoiseModel
from simulator.engine.signal import create_signal_generator, SignalGenerator
from simulator.sensors.base import BaseSensor, SensorReading
from simulator.utils.logger import get_logger

logger = get_logger(__name__)


class AccelSensor(BaseSensor):
    """Simulates the accelerometer magnitude of a wrist-worn device."""

    def __init__(
        self,
        params:               SensorParams,
        mapper:               ConditionMapper,
        threshold_multiplier: float = 1.0,
    ) -> None:
        self._params = params
        self._mapper = mapper
        self._threshold_multiplier = threshold_multiplier
        self._signal_gen: SignalGenerator = create_signal_generator(
            params.behavior_type, params.signal_params
        )
        self._noise_model: NoiseModel = create_noise_model(
            params.noise_model, params.noise_intensity, params.noise_params
        )
        self._last_value: float = (params.min_value + params.max_value) / 2.0

    @property
    def sensor_name(self) -> str:
        return "accel_magnitude"

    @property
    def sampling_interval_ms(self) -> int:
        return self._params.sampling_interval_ms

    def update_params(self, params: SensorParams) -> None:
        """Rebuild signal and noise models when the phase changes."""
        self._params = params
        self._signal_gen = create_signal_generator(params.behavior_type, params.signal_params)
        self._noise_model = create_noise_model(
            params.noise_model, params.noise_intensity, params.noise_params
        )
        self._signal_gen.reset()
        self._noise_model.reset()

    def tick(
        self,
        phase_name:       str,
        sim_time_seconds: float,
        phase_progress:   float = 0.0,
        override_value:   float | None = None,
    ) -> SensorReading:
        """Generate one accelerometer magnitude reading."""
        if override_value is not None:
            base = override_value
        else:
            base = self._signal_gen.generate(
                self._params.min_value,
                self._params.max_value,
                phase_progress,
            )

        phase_range = self._params.max_value - self._params.min_value
        noisy = self._noise_model.apply(
            base,
            max(phase_range, abs(base)) if override_value is not None else phase_range,
        )

        final = round(max(0.0, noisy), 3)
        self._last_value = final
        condition = self._mapper.classify("accel_magnitude", final, self._threshold_multiplier)

        return SensorReading(
            sensor_name=  "accel_magnitude",
            value=        final,
            unit=         self._params.unit,
            condition=    condition.condition,
            quality=      "good",
            fault_active= False,
            phase=        phase_name,
            extra=        {},
        )
