/**
 * Build the link to a patient's Grafana detail dashboard.
 *
 * Grafana runs on port 3000 of the same machine that serves this UI, so the
 * host is taken from the address bar — "localhost" on a laptop, the server's
 * address on AWS. Set VITE_GRAFANA_URL at build time to override (for example
 * when Grafana sits behind a reverse proxy on a different address).
 */
const GRAFANA_BASE: string =
  (import.meta.env.VITE_GRAFANA_URL as string | undefined)?.replace(/\/$/, '') ??
  `${window.location.protocol}//${window.location.hostname}:3000`;

export function grafanaPatientUrl(patientLabel: string): string {
  return (
    `${GRAFANA_BASE}/d/healthcare-detail/healthcare-patient-detail` +
    `?var-device_id=${encodeURIComponent(patientLabel)}&from=now-10m&to=now`
  );
}
