"""
simulator/core/population_norms.py
-----------------------------------
Looks up population reference baselines (HR, SpO2, HRV) by age band and sex
from config/population_norms.yaml.

Sources and validation status live in the YAML for developers and clinical
reviewers only. population_baseline() returns plain numbers and nothing else,
so nothing about provenance reaches the Demo API or the UI. norm_info() exposes
provenance for a future info button.
"""

from __future__ import annotations

from pathlib import Path
from typing import Any

import yaml

from simulator.core.persona_loader import ConfigurationError
from simulator.utils.logger import get_logger

logger = get_logger(__name__)

DEFAULT_NORMS_PATH = Path("config") / "population_norms.yaml"

# Vital name in the norms file -> prefix of the keys the rule engine expects.
_SEED_VITALS: dict[str, str] = {
    "heart_rate":             "hr",
    "spo2":                   "spo2",
    "heart_rate_variability": "hrv",
}

# 95% span of a normal distribution is 2 * 1.96 standard deviations.
_SPAN_95_IN_SD = 3.92


def _load(path: Path) -> dict[str, Any]:
    """Read and parse the norms YAML, raising ConfigurationError if unusable."""
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    except (OSError, yaml.YAMLError) as exc:
        raise ConfigurationError(f"Cannot read population norms file {path}: {exc}") from exc
    if "vitals" not in data:
        raise ConfigurationError(f"Population norms file {path} is missing the 'vitals' section")
    return data


def age_to_band(age: int) -> str:
    """Map an age in years to the norms file's age band label."""
    if age < 40:
        return "20-39"
    if age < 60:
        return "40-59"
    if age < 80:
        return "60-79"
    return "80+"


def _entry(vital: dict[str, Any], vital_name: str, age_band: str, sex: str, path: Path) -> dict[str, Any]:
    """Return the stats dict for one vital, falling back from sex to 'any'."""
    band = vital.get("bands", {}).get(age_band)
    if band is None:
        raise ConfigurationError(f"{path}: no '{age_band}' band for vital '{vital_name}'")
    entry = band.get(sex) or band.get("any")
    if entry is None:
        raise ConfigurationError(f"{path}: no '{sex}' or 'any' entry in '{vital_name}' band '{age_band}'")
    return entry


def _mean_std(vital: dict[str, Any], entry: dict[str, Any]) -> tuple[float, float]:
    """Convert a stats entry to (mean, std), deriving std from percentiles if needed."""
    if "std" in entry:
        return float(entry["mean"]), float(entry["std"])
    span = float(entry["p97_5"]) - float(entry["p2_5"])
    return float(entry["mean"]), span / _SPAN_95_IN_SD


def population_baseline(age_band: str, sex: str = "any", path: Path = DEFAULT_NORMS_PATH) -> dict[str, float]:
    """Return hr/spo2/hrv mean and std for a demographic, as the rule engine expects."""
    data = _load(path)
    out: dict[str, float] = {}
    placeholders: list[str] = []
    for vital_name, prefix in _SEED_VITALS.items():
        vital = data["vitals"].get(vital_name)
        if vital is None:
            raise ConfigurationError(f"{path}: missing vital '{vital_name}'")
        mean, std = _mean_std(vital, _entry(vital, vital_name, age_band, sex, path))
        out[f"{prefix}_mean"] = mean
        out[f"{prefix}_std"] = std
        if vital.get("status") != "sourced":
            placeholders.append(vital_name)
    if placeholders:
        logger.info(
            "Population baseline uses placeholder values",
            extra={"event": "population_norms_placeholder", "vitals": placeholders,
                   "age_band": age_band, "sex": sex},
        )
    return out


def norm_info(vital_name: str, path: Path = DEFAULT_NORMS_PATH) -> dict[str, Any]:
    """Return status, source citation and notes for a vital (for a future info button)."""
    data = _load(path)
    vital = data["vitals"].get(vital_name, {})
    source = data.get("sources", {}).get(vital.get("source", ""), {})
    return {
        "status": vital.get("status", "unknown"),
        "unit": vital.get("unit"),
        "note": vital.get("note"),
        "source": source or None,
    }
