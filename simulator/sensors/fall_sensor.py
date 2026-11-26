"""
simulator/sensors/fall_sensor.py
----------------------------------
Fall flag from the wrist unit's own fall detection.

Produces:
  - fall_detected (boolean, 0 or 1)

Reads 0 unless a scenario event overrides it to 1 (the `fall` event, or the
operator's Fall button). The cloud rule engine reacts to a 1 instantly via
instant_rules in config/cloud_rules.yaml, mirroring the real firmware, which
reports a fall flag rather than leaving the cloud to infer it from acceleration.
"""

from __future__ import annotations

from typing import Any

from simulator.sensors.base import BaseSensor, SensorReading


class FallSensor(BaseSensor):
    """Publishes 0 normally and 1 while a fall override is active."""

    def __init__(self, sampling_interval_ms: int = 1000) -> None:
        self._sampling_interval_ms = sampling_interval_ms

    @property
    def sensor_name(self) -> str:
        return "fall_detected"

    @property
    def sampling_interval_ms(self) -> int:
        return self._sampling_interval_ms

    def update_params(self, params: Any) -> None:
        # Scenario phases do not shape a boolean flag; only the interval matters.
        self._sampling_interval_ms = params.sampling_interval_ms

    def tick(
        self,
        phase_name:       str,
        sim_time_seconds: float,
        phase_progress:   float = 0.0,
        override_value:   float | None = None,
    ) -> SensorReading:
        """Generate one fall flag reading."""
        fallen = override_value is not None and override_value >= 0.5
        return SensorReading(
            sensor_name=  "fall_detected",
            value=        1.0 if fallen else 0.0,
            unit=         "boolean",
            condition=    "critical" if fallen else "normal",
            quality=      "good",
            fault_active= False,
            phase=        phase_name,
            extra=        {},
        )
