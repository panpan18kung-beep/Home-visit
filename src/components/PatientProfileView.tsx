import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardPlus,
  Clock,
  Navigation,
  Pill,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type { MedicationItem, Patient } from '../types/patient';
import { PatientAvatar } from './PatientAvatar';

interface PatientProfileViewProps {
  patient: Patient;
  showFullProfile: boolean;
  onStartVisit: () => void;
  onAddComment: (hn: string, author: string, message: string) => void;
  onAddMedication: (hn: string, med: MedicationItem) => void;
  onRemoveMedication: (hn: string, medId: string) => void;
  onToggleVisitResolved: (hn: string, visitId: string) => void;
}

export function PatientProfileView({
  patient,
  showFullProfile,
  onStartVisit,
  onAddComment,
  onAddMedication,
  onRemoveMedication,
  onToggleVisitResolved,
}: PatientProfileViewProps) {
  const [commentText, setCommentText] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('ภก.กิตติพงศ์ วงศ์สุวรรณ');
  const [showMedForm, setShowMedForm] = useState(false);
  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('');
  const [medSchedule, setMedSchedule] = useState('');
  const [medHighAlert, setMedHighAlert] = useState(false);

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(
      patient.hn,
      commentAuthor.trim() || 'ทีมสหวิชาชีพ',
      trimmed
    );
    setCommentText('');
  };

  const handleMedSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!medName.trim()) return;
    onAddMedication(patient.hn, {
      id: `m-${Date.now()}`,
      name: medName.trim(),
      dosage: medDosage.trim() || 'ตามแพทย์สั่ง',
      schedule: medSchedule.trim() || 'วันละ 1 ครั้ง',
      highAlert: medHighAlert,
    });
    setMedName('');
    setMedDosage('');
    setMedSchedule('');
    setMedHighAlert(false);
    setShowMedForm(false);
  };

  const latestComment = patient.teamComments[0];
  const otherComments = showFullProfile
    ? patient.teamComments.slice(1)
    : patient.teamComments.slice(1, 3);

  return (
    <div className="flex flex-col gap-4">
      {/* Patient Profile Card */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <PatientAvatar src={patient.avatar} name={patient.name} size="lg" />
            <div className="min-w-0">
              <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface truncate">
                {patient.name} ({patient.age} ปี)
              </h2>
              <p className="font-mono text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums">
                HN {patient.hn} • {patient.coverage}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${patient.coords}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-md bg-light-secondary-container text-light-on-secondary-container hover:bg-light-secondary-container/80 whitespace-nowrap shrink-0 transition-colors"
            >
              <Navigation className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-headline text-[14px] leading-[20px] font-medium">
                นำทาง Maps
              </span>
            </a>
            <button
              type="button"
              onClick={onStartVisit}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <ClipboardPlus className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-headline text-[14px] leading-[20px] font-medium">
                บันทึกเยี่ยมบ้าน
              </span>
            </button>
          </div>
        </div>

        {/* Allergy Alert */}
        {patient.hasAllergy ? (
          <div
            role="alert"
            className="p-3 rounded-md bg-light-error-container text-light-on-error-container border border-light-error flex items-center gap-2.5"
          >
            <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <p className="font-headline text-[14px] leading-[20px] font-medium">
              ประวัติแพ้ยา: {patient.allergy}
            </p>
          </div>
        ) : (
          <div className="p-3 rounded-md bg-success-container text-on-success-container border border-success/40 flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
            <p className="font-headline text-[14px] leading-[20px] font-medium">
              ประวัติแพ้ยา: {patient.allergy}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-light-outline-variant">
          <div>
            <p className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant">
              โรคประจำตัว
            </p>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface mt-0.5">
              {patient.conditions}
            </p>
          </div>
          <div>
            <p className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant">
              ผู้ดูแล / เบอร์ติดต่อ
            </p>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface mt-0.5">
              {patient.caregiver}
            </p>
          </div>
        </div>
      </div>

      {/* Latest Visit & Team Comments */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface text-balance">
            การเยี่ยมล่าสุด ({patient.lastVisit}) &amp; ความเห็นทีม
          </h3>
          {patient.redFlagReason && (
            <span className="font-mono text-[12px] font-medium text-light-error tabular-nums">
              Red Flag: {patient.redFlagReason}
            </span>
          )}
        </div>

        <p className="font-body text-[14px] leading-[22px] text-light-on-surface text-pretty">
          {patient.lastSummary}
        </p>

        {latestComment && (
          <div className="p-3.5 rounded-md bg-light-surface-container-low">
            <p className="font-label text-[12px] leading-[16px] font-semibold text-light-primary tabular-nums">
              {latestComment.author} • {latestComment.timestamp}
            </p>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface mt-0.5 text-pretty">
              {latestComment.message}
            </p>
          </div>
        )}

        {otherComments.map((c) => (
          <div
            key={c.id}
            className="px-3.5 py-2.5 rounded-md bg-light-surface-container-low/70"
          >
            <p className="font-label text-[12px] leading-[16px] font-semibold text-light-secondary tabular-nums">
              {c.author} • {c.timestamp}
            </p>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface mt-0.5">
              {c.message}
            </p>
          </div>
        ))}

        {/* Quick Team Comment Form */}
        <form
          onSubmit={handleCommentSubmit}
          className="pt-2 border-t border-light-outline-variant/60 flex flex-col sm:flex-row gap-2"
        >
          <select
            value={commentAuthor}
            onChange={(e) => setCommentAuthor(e.target.value)}
            aria-label="ผู้บันทึกความเห็น"
            className="min-h-[44px] px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-body text-[13px] text-light-on-surface shrink-0"
          >
            <option value="ภก.กิตติพงศ์ วงศ์สุวรรณ">ภก.กิตติพงศ์ (เภสัชกร)</option>
            <option value="พญ.อรุณี (อายุรศาสตร์)">พญ.อรุณี (แพทย์)</option>
            <option value="พยาบาลวิชาชีพ วิภา (รพ.สต.)">พว.วิภา (พยาบาล)</option>
            <option value="ทีม Palliative Care">ทีม Palliative Care</option>
          </select>
          <input
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="เพิ่มความเห็นหรือคำแนะนำสำหรับทีม..."
            aria-label="เพิ่มความเห็นทีม"
            className="flex-1 min-h-[44px] px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-body text-[13px] text-light-on-surface"
          />
          <button
            type="submit"
            disabled={!commentText.trim()}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-md bg-light-secondary-container text-light-on-secondary-container font-headline text-[13px] font-medium hover:bg-light-secondary-container/80 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>ส่งความเห็น</span>
          </button>
        </form>
      </div>

      {/* Active Medications List */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Pill className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />
            <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface">
              รายการยาปัจจุบัน ({patient.medications.length} รายการ)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowMedForm((v) => !v)}
            className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-md border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low font-label text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>เพิ่มยา</span>
          </button>
        </div>

        {showMedForm && (
          <form
            onSubmit={handleMedSubmit}
            className="p-3.5 rounded-md bg-light-surface-container-low grid grid-cols-1 sm:grid-cols-3 gap-2.5"
          >
            <input
              value={medName}
              onChange={(e) => setMedName(e.target.value)}
              placeholder="ชื่อยา / ความแรง *"
              className="min-h-[40px] px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-body text-[13px]"
            />
            <input
              value={medDosage}
              onChange={(e) => setMedDosage(e.target.value)}
              placeholder="ขนาดที่ใช้ (เช่น 1 เม็ด)"
              className="min-h-[40px] px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-body text-[13px]"
            />
            <input
              value={medSchedule}
              onChange={(e) => setMedSchedule(e.target.value)}
              placeholder="วิธีใช้ (เช่น หลังอาหารเช้า)"
              className="min-h-[40px] px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-body text-[13px]"
            />
            <div className="sm:col-span-3 flex flex-wrap items-center justify-between gap-2 pt-1">
              <label className="inline-flex items-center gap-2 text-[13px] font-body text-light-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={medHighAlert}
                  onChange={(e) => setMedHighAlert(e.target.checked)}
                  className="w-4 h-4 rounded accent-light-error"
                />
                <span>ยาความเสี่ยงสูง (High-Alert Drug)</span>
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowMedForm(false)}
                  className="min-h-[36px] px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[12px] font-label font-semibold cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="min-h-[36px] px-3.5 rounded-md bg-light-primary text-light-on-primary text-[12px] font-label font-semibold cursor-pointer"
                >
                  บันทึกรายการยา
                </button>
              </div>
            </div>
          </form>
        )}

        {patient.medications.length === 0 ? (
          <p className="font-body text-[13px] text-light-on-surface-variant py-2">
            ยังไม่มีรายการยาที่บันทึกไว้ กด &ldquo;เพิ่มยา&rdquo; เพื่อเริ่มบันทึก
          </p>
        ) : (
          <div className="divide-y divide-light-outline-variant/60">
            {patient.medications.map((med) => (
              <div
                key={med.id}
                className="py-2.5 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <p className="font-headline text-[14px] font-medium text-light-on-surface">
                      {med.name}
                    </p>
                    {med.highAlert && (
                      <span className="font-label text-[11px] font-semibold text-light-error">
                        • High-Alert
                      </span>
                    )}
                  </div>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {med.dosage} · {med.schedule}
                    {med.note ? ` · ${med.note}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveMedication(patient.hn, med.id)}
                  aria-label={`ลบยา ${med.name}`}
                  className="w-8 h-8 rounded-md text-light-outline hover:text-light-error hover:bg-light-error-container/50 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Visit History Timeline */}
      {(showFullProfile || patient.visits.length > 0) && (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />
            <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface">
              ประวัติการเยี่ยมบ้าน ({patient.visits.length} ครั้ง)
            </h3>
          </div>

          {patient.visits.length === 0 ? (
            <div className="p-4 rounded-md bg-light-surface-container-low text-center">
              <p className="font-body text-[13px] text-light-on-surface-variant">
                ยังไม่มีประวัติการเยี่ยมบ้านสำหรับผู้ป่วยรายนี้
              </p>
            </div>
          ) : (
            <div className="divide-y divide-light-outline-variant/60">
              {patient.visits.map((visit) => (
                <div key={visit.id} className="py-3 first:pt-1 last:pb-1 flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-[13px]">
                      <span className="font-headline font-semibold text-light-on-surface tabular-nums">
                        {visit.date}
                      </span>
                      <span className="text-light-outline" aria-hidden="true">·</span>
                      <span className="font-body text-light-on-surface-variant">
                        {visit.clinician}
                      </span>
                    </div>
                    {visit.drps.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onToggleVisitResolved(patient.hn, visit.id)}
                        className={`inline-flex items-center gap-1 min-h-[28px] px-2.5 rounded-full text-[12px] font-label font-semibold cursor-pointer transition-colors ${
                          visit.resolved
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-warning-container text-on-warning-container'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{visit.resolved ? 'แก้ไขแล้ว' : 'รอติดตาม'}</span>
                      </button>
                    )}
                  </div>

                  {/* Compact Vitals Row */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                    <span>
                      BP <strong className="text-light-on-surface">{visit.sbp}/{visit.dbp}</strong> mmHg
                    </span>
                    {visit.dtx !== null && (
                      <span>
                        DTX <strong className={visit.dtx >= 250 ? 'text-light-error' : 'text-light-on-surface'}>{visit.dtx}</strong> mg/dL
                      </span>
                    )}
                    {visit.inr !== null && (
                      <span>
                        INR <strong className={visit.inr >= 3.1 || visit.inr < 1.8 ? 'text-light-error' : 'text-light-on-surface'}>{visit.inr}</strong>
                      </span>
                    )}
                    <span>
                      Adherence <strong className="text-light-on-surface">{visit.adherence}%</strong>
                    </span>
                  </div>

                  <p className="font-body text-[13px] leading-[20px] text-light-on-surface">
                    {visit.summary}
                  </p>

                  {visit.drps.length > 0 && (
                    <p className="font-body text-[12px] text-light-tertiary">
                      DRPs ที่พบ: {visit.drps.join(' · ')}
                    </p>
                  )}

                  {showFullProfile && visit.soap && (
                    <pre className="whitespace-pre-wrap font-body text-[12px] leading-[19px] text-light-on-surface-variant bg-light-surface-container-low rounded-md p-3">
                      {visit.soap}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
