import { useState } from 'react';
import { X, Loader2, Stethoscope, RotateCcw } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { setPatientBaseline, resetPatientBaseline } from '../api/patients';
import type { PatientState } from '../types';
import { cn } from '../lib/utils';

interface SetBaselineModalProps {
  patient: PatientState;
  onClose: () => void;
}

type Pair = [number | undefined, number | undefined] | 'invalid';

function parsePair(minStr: string, maxStr: string): Pair {
  const minEmpty = minStr.trim() === '';
  const maxEmpty = maxStr.trim() === '';
  if (minEmpty && maxEmpty) return [undefined, undefined];
  if (minEmpty || maxEmpty) return 'invalid';
  const min = parseFloat(minStr);
  const max = parseFloat(maxStr);
  if (Number.isNaN(min) || Number.isNaN(max) || min >= max) return 'invalid';
  return [min, max];
}

interface RangeFieldProps {
  label: string;
  unit: string;
  min: string;
  max: string;
  onMinChange: (v: string) => void;
  onMaxChange: (v: string) => void;
  invalid: boolean;
}

function RangeField({ label, unit, min, max, onMinChange, onMaxChange, invalid }: RangeFieldProps) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
        Normal {label} Range <span className="text-slate-400 font-normal">({unit})</span>
      </label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={min}
          onChange={(e) => onMinChange(e.target.value)}
          placeholder="min"
          className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <span className="text-slate-400 text-sm">–</span>
        <input
          type="number"
          value={max}
          onChange={(e) => onMaxChange(e.target.value)}
          placeholder="max"
          className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
      </div>
      {invalid && (
        <p className="text-xs text-red-600 mt-1.5">Enter both min and max, with min less than max — or leave both blank.</p>
      )}
    </div>
  );
}

export function SetBaselineModal({ patient, onClose }: SetBaselineModalProps) {
  const qc = useQueryClient();

  const [hrMin, setHrMin]     = useState('');
  const [hrMax, setHrMax]     = useState('');
  const [spo2Min, setSpo2Min] = useState('');
  const [spo2Max, setSpo2Max] = useState('');
  const [hrvMin, setHrvMin]   = useState('');
  const [hrvMax, setHrvMax]   = useState('');
  const [error, setError]     = useState('');

  const hrPair   = parsePair(hrMin, hrMax);
  const spo2Pair = parsePair(spo2Min, spo2Max);
  const hrvPair  = parsePair(hrvMin, hrvMax);

  const anyEntered = hrPair !== 'invalid' && (hrPair[0] !== undefined)
    || spo2Pair !== 'invalid' && (spo2Pair[0] !== undefined)
    || hrvPair !== 'invalid' && (hrvPair[0] !== undefined);

  const setBaseline = useMutation({
    mutationFn: () => {
      const payload: Record<string, number> = {};
      if (hrPair !== 'invalid' && hrPair[0] !== undefined) {
        payload.heart_rate_min = hrPair[0];
        payload.heart_rate_max = hrPair[1]!;
      }
      if (spo2Pair !== 'invalid' && spo2Pair[0] !== undefined) {
        payload.spo2_min = spo2Pair[0];
        payload.spo2_max = spo2Pair[1]!;
      }
      if (hrvPair !== 'invalid' && hrvPair[0] !== undefined) {
        payload.hrv_min = hrvPair[0];
        payload.hrv_max = hrvPair[1]!;
      }
      return setPatientBaseline(patient.patient_id, payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['fleet'] });
      onClose();
    },
    onError: (err: Error) => setError(err.message),
  });

  const resetBaseline = useMutation({
    mutationFn: () => resetPatientBaseline(patient.patient_id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['fleet'] });
      onClose();
    },
    onError: (err: Error) => setError(err.message),
  });

  const canSubmit =
    !setBaseline.isPending &&
    hrPair !== 'invalid' && spo2Pair !== 'invalid' && hrvPair !== 'invalid' &&
    anyEntered;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col overflow-hidden"
          style={{ maxHeight: '90vh' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Set Clinician Baseline</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Overrides the AI baseline for {patient.label} — skips learning and replaces population defaults
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg p-1.5 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto thin-scroll px-6 py-5 space-y-5">
            <RangeField
              label="Heart Rate" unit="bpm"
              min={hrMin} max={hrMax}
              onMinChange={setHrMin} onMaxChange={setHrMax}
              invalid={hrPair === 'invalid'}
            />
            <RangeField
              label="SpO₂" unit="%"
              min={spo2Min} max={spo2Max}
              onMinChange={setSpo2Min} onMaxChange={setSpo2Max}
              invalid={spo2Pair === 'invalid'}
            />
            <RangeField
              label="HRV" unit="ms"
              min={hrvMin} max={hrvMax}
              onMinChange={setHrvMin} onMaxChange={setHrvMax}
              invalid={hrvPair === 'invalid'}
            />

            <p className="text-xs text-slate-400">
              Leave a vital blank to fall back to the persona's population range for it.
              At least one range must be entered.
            </p>

            <div className="pt-3 border-t border-slate-100">
              <button
                onClick={() => resetBaseline.mutate()}
                disabled={resetBaseline.isPending}
                className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-600 transition-colors disabled:opacity-40"
              >
                {resetBaseline.isPending ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <RotateCcw size={12} />
                )}
                {resetBaseline.isPending ? 'Resetting…' : 'Reset to AI auto-learn'}
              </button>
              <p className="text-[10px] text-slate-400 mt-1">
                Discards this baseline (however it was set) and puts the device back into normal learning mode.
              </p>
            </div>

            {error && (
              <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3 bg-slate-50">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => setBaseline.mutate()}
              disabled={!canSubmit}
              className={cn(
                'flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all',
                'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-sm',
                'disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100',
              )}
            >
              {setBaseline.isPending ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Stethoscope size={15} />
              )}
              {setBaseline.isPending ? 'Saving…' : 'Set Baseline'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
