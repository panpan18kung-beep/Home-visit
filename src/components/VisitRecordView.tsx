import { useState, useEffect, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  DRP_OPTIONS,
  type DrpCategory,
  type Patient,
  type VisitRecord,
} from '../types/patient';
import { formatThaiDate, PHARMACIST_INFO } from '../data/initialPatients';

interface VisitRecordViewProps {
  patient: Patient;
  onSaveVisit: (hn: string, visit: VisitRecord) => void;
}

export function VisitRecordView({ patient, onSaveVisit }: VisitRecordViewProps) {
  const latestVisit = patient.visits[0];
  const isWarfarinPatient = patient.risks.includes('Warfarin');

  const [sbp, setSbp] = useState<string>(String(latestVisit?.sbp ?? 128));
  const [dbp, setDbp] = useState<string>(String(latestVisit?.dbp ?? 82));
  const [dtx, setDtx] = useState<string>(
    latestVisit?.dtx !== null && latestVisit?.dtx !== undefined
      ? String(latestVisit.dtx)
      : '130'
  );
  const [inr, setInr] = useState<string>(
    latestVisit?.inr !== null && latestVisit?.inr !== undefined
      ? String(latestVisit.inr)
      : isWarfarinPatient
        ? '2.5'
        : ''
  );
  const [adherence, setAdherence] = useState<string>(
    String(latestVisit?.adherence ?? 85)
  );
  const [drps, setDrps] = useState<DrpCategory[]>(
    latestVisit?.drps ?? []
  );
  const [soap, setSoap] = useState<string>(
    latestVisit?.soap ??
      `S: ผู้ป่วยให้ข้อมูลการใช้ยาที่บ้าน\nO: BP ${latestVisit?.sbp ?? 128}/${latestVisit?.dbp ?? 82} mmHg\nA: ประเมินความร่วมมือในการใช้ยาและอาการข้างเคียง\nP: ให้คำแนะนำการใช้ยาที่ถูกต้องและนัดติดตาม`
  );
  const [savedMessage, setSavedMessage] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  // Sync draft values when pharmacist switches patient
  useEffect(() => {
    const latest = patient.visits[0];
    const hasWarfarin = patient.risks.includes('Warfarin');
    setSbp(String(latest?.sbp ?? 128));
    setDbp(String(latest?.dbp ?? 82));
    setDtx(
      latest?.dtx !== null && latest?.dtx !== undefined
        ? String(latest.dtx)
        : '130'
    );
    setInr(
      latest?.inr !== null && latest?.inr !== undefined
        ? String(latest.inr)
        : hasWarfarin
          ? '2.5'
          : ''
    );
    setAdherence(String(latest?.adherence ?? 85));
    setDrps(latest?.drps ?? []);
    setSoap(
      latest?.soap ??
        `S: ผู้ป่วยให้ข้อมูลการใช้ยาที่บ้าน\nO: BP ${latest?.sbp ?? 128}/${latest?.dbp ?? 82} mmHg\nA: ประเมินความร่วมมือในการใช้ยา\nP: แนะนำการใช้ยาและนัดติดตาม`
    );
    setSavedMessage('');
    setFormError('');
  }, [patient.hn, patient.risks, patient.visits]);

  const toggleDrp = (drp: DrpCategory) => {
    setSavedMessage('');
    setDrps((prev) =>
      prev.includes(drp) ? prev.filter((item) => item !== drp) : [...prev, drp]
    );
  };

  const sbpNum = Number(sbp);
  const dbpNum = Number(dbp);
  const dtxNum = dtx.trim() === '' ? null : Number(dtx);
  const inrNum = inr.trim() === '' ? null : Number(inr);
  const adherenceNum = Number(adherence);

  const warnings: string[] = [];
  if (Number.isFinite(inrNum) && inrNum !== null && (inrNum >= 3.1 || inrNum < 1.8)) {
    warnings.push(`INR ${inrNum} อยู่นอกช่วงเป้าหมาย (2.0–3.0)`);
  }
  if (Number.isFinite(dtxNum) && dtxNum !== null && (dtxNum >= 250 || dtxNum < 70)) {
    warnings.push(`DTX ${dtxNum} mg/dL เกินเกณฑ์เฝ้าระวัง`);
  }
  if (Number.isFinite(sbpNum) && sbpNum >= 160) {
    warnings.push(`BP สูง (${sbpNum}/${dbpNum} mmHg)`);
  }

  const handleReset = () => {
    setSbp('');
    setDbp('');
    setDtx('');
    setInr('');
    setAdherence('100');
    setDrps([]);
    setSoap('S: \nO: \nA: \nP: ');
    setSavedMessage('');
    setFormError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(sbpNum) || sbpNum <= 0 || !Number.isFinite(dbpNum) || dbpNum <= 0) {
      setFormError('กรุณากรอกค่าความดันโลหิต SBP และ DBP ให้ถูกต้อง');
      return;
    }
    if (!Number.isFinite(adherenceNum) || adherenceNum < 0 || adherenceNum > 100) {
      setFormError('กรุณากรอกค่า Adherence ระหว่าง 0–100%');
      return;
    }

    const soapClean = soap.trim();
    const summaryParts: string[] = [];
    if (inrNum !== null && Number.isFinite(inrNum)) summaryParts.push(`INR ${inrNum}`);
    summaryParts.push(`BP ${sbpNum}/${dbpNum} mmHg`);
    if (dtxNum !== null && Number.isFinite(dtxNum)) summaryParts.push(`DTX ${dtxNum} mg/dL`);
    summaryParts.push(`Adherence ${adherenceNum}%`);
    if (drps.length > 0) summaryParts.push(`พบ DRPs: ${drps.join(', ')}`);

    const newVisit: VisitRecord = {
      id: `v-${Date.now()}`,
      date: formatThaiDate(),
      clinician: PHARMACIST_INFO.name,
      sbp: sbpNum,
      dbp: dbpNum,
      dtx: dtxNum !== null && Number.isFinite(dtxNum) ? dtxNum : null,
      inr: inrNum !== null && Number.isFinite(inrNum) ? inrNum : null,
      adherence: adherenceNum,
      drps,
      soap: soapClean,
      summary: soapClean
        ? `${summaryParts.join(' · ')} — ${soapClean.split('\n')[0].replace(/^S:\s*/, '')}`
        : summaryParts.join(' · '),
      resolved: drps.length === 0,
    };

    onSaveVisit(patient.hn, newVisit);
    setFormError('');
    setSavedMessage(`บันทึกข้อมูลการเยี่ยมบ้านของ ${patient.name} สำเร็จแล้ว`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-headline text-[18px] leading-[26px] font-semibold text-light-on-surface">
          บันทึกการเยี่ยมบ้าน: {patient.name}
        </h2>
        <span className="font-mono text-[14px] leading-[20px] font-medium text-light-primary tabular-nums">
          HN {patient.hn}
        </span>
      </div>

      {/* Vital Signs Grid */}
      <div
        className={`grid grid-cols-2 ${
          isWarfarinPatient || inr ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
        } gap-3`}
      >
        <label className="flex flex-col gap-1">
          <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
            SBP (mmHg)
          </span>
          <input
            value={sbp}
            onChange={(e) => {
              setSbp(e.target.value);
              setSavedMessage('');
            }}
            type="number"
            min={50}
            max={300}
            className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-mono text-[14px] leading-[20px] font-medium tabular-nums bg-light-surface-container-lowest"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
            DBP (mmHg)
          </span>
          <input
            value={dbp}
            onChange={(e) => {
              setDbp(e.target.value);
              setSavedMessage('');
            }}
            type="number"
            min={30}
            max={200}
            className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-mono text-[14px] leading-[20px] font-medium tabular-nums bg-light-surface-container-lowest"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
            DTX (mg/dL)
          </span>
          <input
            value={dtx}
            onChange={(e) => {
              setDtx(e.target.value);
              setSavedMessage('');
            }}
            type="number"
            min={20}
            max={800}
            placeholder="—"
            className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-mono text-[14px] leading-[20px] font-medium tabular-nums bg-light-surface-container-lowest"
          />
        </label>
        {(isWarfarinPatient || inr) && (
          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
              INR
            </span>
            <input
              value={inr}
              onChange={(e) => {
                setInr(e.target.value);
                setSavedMessage('');
              }}
              type="number"
              step="0.1"
              min={0.5}
              max={15}
              placeholder="2.0–3.0"
              className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-mono text-[14px] leading-[20px] font-medium tabular-nums bg-light-surface-container-lowest"
            />
          </label>
        )}
        <label className="flex flex-col gap-1">
          <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
            Adherence (%)
          </span>
          <input
            value={adherence}
            onChange={(e) => {
              setAdherence(e.target.value);
              setSavedMessage('');
            }}
            type="number"
            min={0}
            max={100}
            className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-mono text-[14px] leading-[20px] font-medium tabular-nums bg-light-surface-container-lowest"
          />
        </label>
      </div>

      {/* Live Clinical Threshold Warnings */}
      {warnings.length > 0 && (
        <div
          role="alert"
          className="p-3 rounded-md bg-warning-container text-on-warning-container border border-warning/40 flex items-start gap-2 text-[13px] font-label"
        >
          <AlertTriangle className="w-[18px] h-[18px] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>ค่าสัญญาณชีพควรเฝ้าระวัง:</strong> {warnings.join(' · ')}
            {' '}(ระบบจะอัปเดตสถานะ Red Flag ให้อัตโนมัติเมื่อบันทึก)
          </p>
        </div>
      )}

      {/* Tap-to-select DRPs */}
      <div className="flex flex-col gap-2">
        <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
          ปัญหา DRPs ที่พบ (Tap-to-select)
        </span>
        <div className="flex flex-wrap gap-2">
          {DRP_OPTIONS.map((drp) => {
            const active = drps.includes(drp);
            return (
              <button
                key={drp}
                type="button"
                onClick={() => toggleDrp(drp)}
                className={`min-h-[44px] px-3.5 rounded-full border font-label text-[12px] leading-[16px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {drp}
              </button>
            );
          })}
        </div>
      </div>

      {/* SOAP Note & Counseling */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
          SOAP Note &amp; Counseling
        </span>
        <textarea
          value={soap}
          onChange={(e) => {
            setSoap(e.target.value);
            setSavedMessage('');
          }}
          rows={5}
          className="p-3 rounded-md border border-light-outline-variant font-body text-[14px] leading-[22px] text-light-on-surface bg-light-surface-container-lowest"
        />
      </label>

      {formError && (
        <div
          role="alert"
          className="p-3 rounded-md bg-light-error-container text-light-on-error-container border border-light-error font-label text-[13px]"
        >
          {formError}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-md border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low font-headline text-[14px] font-medium cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>ล้างฟอร์ม</span>
        </button>
        <button
          type="submit"
          className="min-h-[44px] px-5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container font-headline text-[14px] leading-[20px] font-medium cursor-pointer"
        >
          บันทึกการเยี่ยมบ้าน
        </button>
      </div>

      {savedMessage && (
        <div
          role="status"
          className="p-3 rounded-md bg-success-container text-on-success-container font-label text-[13px] font-semibold flex items-center gap-2"
        >
          <CheckCircle2 className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
          <span>{savedMessage}</span>
        </div>
      )}
    </form>
  );
}
