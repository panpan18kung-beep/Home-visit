import { AlertTriangle, Printer } from 'lucide-react';
import {
  BASELINE_MONTHLY_STATS,
  PHARMACIST_INFO,
} from '../data/initialPatients';
import { DRP_OPTIONS, type Patient } from '../types/patient';

interface DashboardSummaryViewProps {
  patient: Patient;
  patients: Patient[];
  addedVisitsCount: number;
  addedDrpsCounts: Record<string, number>;
  resolvedSessionDelta: number;
}

export function DashboardSummaryView({
  patient,
  patients,
  addedVisitsCount,
  addedDrpsCounts,
  resolvedSessionDelta,
}: DashboardSummaryViewProps) {
  const totalVisits = BASELINE_MONTHLY_STATS.visitsThisMonth + addedVisitsCount;

  const drpTotals = DRP_OPTIONS.map((category) => ({
    category,
    count:
      (BASELINE_MONTHLY_STATS.drpBreakdown[category] ?? 0) +
      (addedDrpsCounts[category] ?? 0),
  }));

  const totalDrps = drpTotals.reduce((acc, item) => acc + item.count, 0);
  const maxDrpCount = Math.max(1, ...drpTotals.map((d) => d.count));

  const resolvedTotal = Math.max(
    0,
    Math.min(totalDrps, BASELINE_MONTHLY_STATS.resolvedCount + resolvedSessionDelta)
  );
  const resolvedPercent =
    totalDrps > 0 ? ((resolvedTotal / totalDrps) * 100).toFixed(1) : '100.0';

  const latestVisit = patient.visits[0];
  const latestComment = patient.teamComments[0];
  const redFlagCount = patients.filter((p) => Boolean(p.redFlagReason)).length;

  return (
    <div className="flex flex-col gap-4">
      {/* KPI Cards */}
      <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4">
          <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
            เยี่ยมบ้านเดือนนี้
          </p>
          <p className="font-headline text-[24px] leading-[32px] font-semibold text-light-primary tabular-nums mt-1">
            {totalVisits} ราย
          </p>
          {addedVisitsCount > 0 && (
            <p className="font-body text-[12px] text-success mt-0.5 tabular-nums">
              +{addedVisitsCount} บันทึกใหม่ในรอบนี้
            </p>
          )}
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4">
          <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
            DRPs ที่พบ
          </p>
          <p className="font-headline text-[24px] leading-[32px] font-semibold text-light-tertiary tabular-nums mt-1">
            {totalDrps} รายการ
          </p>
          <p className="font-body text-[12px] text-light-on-surface-variant mt-0.5 tabular-nums">
            ผู้ป่วย Red Flag ปัจจุบัน {redFlagCount} ราย
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4">
          <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
            แก้ไขสำเร็จ
          </p>
          <p className="font-headline text-[24px] leading-[32px] font-semibold text-success tabular-nums mt-1">
            {resolvedPercent}%
          </p>
          <p className="font-body text-[12px] text-light-on-surface-variant mt-0.5 tabular-nums">
            แก้ไขแล้ว {resolvedTotal} / {totalDrps} รายการ
          </p>
        </div>
      </div>

      {/* DRPs Breakdown Chart (Pure CSS bars) */}
      <div className="no-print bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface">
            สัดส่วนปัญหา DRPs ประจำเดือน
          </h3>
          <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
            รวม {totalDrps} รายการ
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {drpTotals.map((item) => {
            const pct = Math.round((item.count / maxDrpCount) * 100);
            const share = totalDrps > 0 ? Math.round((item.count / totalDrps) * 100) : 0;
            return (
              <div key={item.category} className="grid grid-cols-[120px_1fr_72px] sm:grid-cols-[140px_1fr_80px] items-center gap-3">
                <span className="font-body text-[13px] text-light-on-surface truncate">
                  {item.category}
                </span>
                <div className="h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-light-primary transition-all duration-200"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="font-mono text-[12px] text-light-on-surface-variant text-right tabular-nums">
                  {item.count} ({share}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Printable 1-Page Patient Summary */}
      <div className="print-sheet bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
          <div>
            <h2 className="font-headline text-[18px] leading-[26px] font-semibold text-light-on-surface">
              สรุปผู้ป่วย 1 หน้า: {patient.name}
            </h2>
            <p className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
              HN {patient.hn} • {patient.age} ปี • {patient.coverage} • อัปเดต {patient.lastVisit}
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="font-headline text-[14px] leading-[20px] font-medium">
              พิมพ์ / ส่งออก PDF
            </span>
          </button>
        </div>

        {/* Allergy Notice */}
        <div
          className={`p-3 rounded-md border flex items-center gap-2 ${
            patient.hasAllergy
              ? 'bg-light-error-container text-light-on-error-container border-light-error'
              : 'bg-success-container text-on-success-container border-success/40'
          }`}
        >
          {patient.hasAllergy && (
            <AlertTriangle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
          )}
          <p className="font-label text-[13px] font-semibold">
            ประวัติแพ้ยา: {patient.allergy}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
          <div>
            <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              โรคประจำตัว
            </p>
            <p className="font-body text-light-on-surface mt-0.5">
              {patient.conditions}
            </p>
          </div>
          <div>
            <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              ผู้ดูแล / ที่อยู่
            </p>
            <p className="font-body text-light-on-surface mt-0.5">
              {patient.caregiver}
            </p>
            <p className="font-body text-[12px] text-light-on-surface-variant">
              {patient.address}
            </p>
          </div>
        </div>

        {/* Latest Summary */}
        <div className="pt-3 border-t border-light-outline-variant">
          <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
            สรุปผลการเยี่ยมล่าสุด ({patient.lastVisit})
          </p>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface mt-1">
            {patient.lastSummary}
          </p>
          {latestVisit && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 font-mono text-[12px] text-light-on-surface-variant tabular-nums">
              <span>BP {latestVisit.sbp}/{latestVisit.dbp} mmHg</span>
              {latestVisit.dtx !== null && <span>DTX {latestVisit.dtx} mg/dL</span>}
              {latestVisit.inr !== null && <span>INR {latestVisit.inr}</span>}
              <span>Adherence {latestVisit.adherence}%</span>
            </div>
          )}
        </div>

        {/* Current Meds Summary */}
        <div className="pt-3 border-t border-light-outline-variant">
          <p className="font-label text-[12px] font-semibold text-light-on-surface-variant mb-1.5">
            รายการยาปัจจุบัน ({patient.medications.length} รายการ)
          </p>
          {patient.medications.length === 0 ? (
            <p className="font-body text-[13px] text-light-on-surface-variant">
              ไม่มีรายการยาที่บันทึกไว้
            </p>
          ) : (
            <ul className="space-y-1 font-body text-[13px] text-light-on-surface">
              {patient.medications.map((m) => (
                <li key={m.id}>
                  <strong>{m.name}</strong> — {m.dosage} ({m.schedule})
                  {m.highAlert ? ' [High-Alert]' : ''}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Latest Team Comment */}
        {latestComment && (
          <div className="p-3 rounded-md bg-light-surface-container-low">
            <p className="font-label text-[12px] font-semibold text-light-primary">
              ความเห็นทีม: {latestComment.author} ({latestComment.timestamp})
            </p>
            <p className="font-body text-[13px] text-light-on-surface mt-0.5">
              {latestComment.message}
            </p>
          </div>
        )}

        <div className="pt-2 border-t border-light-outline-variant flex flex-wrap justify-between gap-2 text-[12px] font-body text-light-on-surface-variant">
          <span>ผู้รายงาน: {PHARMACIST_INFO.name}</span>
          <span>{PHARMACIST_INFO.facility}</span>
        </div>
      </div>
    </div>
  );
}
