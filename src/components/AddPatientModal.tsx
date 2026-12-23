import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import {
  ALL_RISK_TAGS,
  type Patient,
  type RiskTag,
} from '../types/patient';
import { formatThaiDate } from '../data/initialPatients';

interface AddPatientModalProps {
  open: boolean;
  existingHns: string[];
  onClose: () => void;
  onAdd: (patient: Patient) => void;
}

export function AddPatientModal({
  open,
  existingHns,
  onClose,
  onAdd,
}: AddPatientModalProps) {
  const [name, setName] = useState('');
  const [hn, setHn] = useState('');
  const [age, setAge] = useState('65');
  const [coverage, setCoverage] = useState('สิทธิบัตรทอง (UC)');
  const [conditions, setConditions] = useState('');
  const [allergy, setAllergy] = useState('');
  const [caregiver, setCaregiver] = useState('');
  const [address, setAddress] = useState('ต.สุเทพ อ.เมือง จ.เชียงใหม่');
  const [selectedRisks, setSelectedRisks] = useState<RiskTag[]>(['Polypharmacy']);
  const [error, setError] = useState('');

  if (!open) return null;

  const toggleRisk = (tag: RiskTag) => {
    setSelectedRisks((prev) =>
      prev.includes(tag) ? prev.filter((r) => r !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedHn = hn.trim();
    const parsedAge = Number(age);

    if (!trimmedName || !trimmedHn) {
      setError('กรุณากรอกชื่อ-นามสกุล และเลข HN');
      return;
    }
    if (existingHns.includes(trimmedHn)) {
      setError('เลข HN นี้มีอยู่ในระบบแล้ว');
      return;
    }
    if (!Number.isFinite(parsedAge) || parsedAge <= 0 || parsedAge > 120) {
      setError('กรุณากรอกอายุให้ถูกต้อง');
      return;
    }

    const allergyText = allergy.trim();
    const hasAllergy =
      allergyText.length > 0 && allergyText !== 'ไม่พบประวัติแพ้ยา';

    const newPatient: Patient = {
      hn: trimmedHn,
      name: trimmedName,
      age: parsedAge,
      avatar: '',
      risks: selectedRisks.length > 0 ? selectedRisks : ['Polypharmacy'],
      allergy: allergyText || 'ไม่พบประวัติแพ้ยา',
      hasAllergy,
      conditions: conditions.trim() || 'อยู่ระหว่างประเมินเพิ่มเติม',
      coverage,
      caregiver: caregiver.trim() || 'ไม่ได้ระบุผู้ดูแล',
      address: address.trim() || 'ต.สุเทพ อ.เมือง จ.เชียงใหม่',
      coords: '18.7883,98.9853',
      lastVisit: formatThaiDate(),
      lastSummary: 'ลงทะเบียนผู้ป่วยใหม่ รอนัดหมายเยี่ยมบ้านครั้งแรก',
      teamComments: [],
      medications: [],
      visits: [],
    };

    onAdd(newPatient);
    setName('');
    setHn('');
    setAge('65');
    setConditions('');
    setAllergy('');
    setCaregiver('');
    setSelectedRisks(['Polypharmacy']);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/40 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-patient-title"
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <h2
            id="add-patient-title"
            className="font-headline text-[18px] font-semibold text-light-on-surface"
          >
            เพิ่มผู้ป่วยเยี่ยมบ้านใหม่
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="w-10 h-10 rounded-md hover:bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {error && (
            <div
              role="alert"
              className="p-2.5 rounded-md bg-light-error-container text-light-on-error-container border border-light-error text-[13px] font-label"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                ชื่อ-นามสกุล *
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="เช่น นายประสิทธิ์ แสงทอง"
                className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-body text-[14px]"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                เลข HN *
              </span>
              <input
                value={hn}
                onChange={(e) => setHn(e.target.value)}
                placeholder="เช่น 6602145"
                className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-mono text-[14px] tabular-nums"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                อายุ (ปี)
              </span>
              <input
                type="number"
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-mono text-[14px] tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                สิทธิการรักษา
              </span>
              <select
                value={coverage}
                onChange={(e) => setCoverage(e.target.value)}
                className="min-h-[44px] px-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-body text-[14px]"
              >
                <option value="สิทธิบัตรทอง (UC)">สิทธิบัตรทอง (UC)</option>
                <option value="สิทธิข้าราชการ">สิทธิข้าราชการ</option>
                <option value="สิทธิประกันสังคม">สิทธิประกันสังคม</option>
                <option value="ชำระเงินเอง">ชำระเงินเอง</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              โรคประจำตัว
            </span>
            <input
              value={conditions}
              onChange={(e) => setConditions(e.target.value)}
              placeholder="เช่น เบาหวานชนิดที่ 2, ความดันโลหิตสูง"
              className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-body text-[14px]"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              ประวัติแพ้ยา
            </span>
            <input
              value={allergy}
              onChange={(e) => setAllergy(e.target.value)}
              placeholder="เว้นว่างหากไม่พบประวัติแพ้ยา"
              className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-body text-[14px]"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              ผู้ดูแล / เบอร์ติดต่อ
            </span>
            <input
              value={caregiver}
              onChange={(e) => setCaregiver(e.target.value)}
              placeholder="เช่น นางสายใจ (ภรรยา) • 081-234-5678"
              className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-body text-[14px]"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              ที่อยู่
            </span>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="min-h-[44px] px-3 rounded-md border border-light-outline-variant font-body text-[14px]"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              กลุ่มความเสี่ยง
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ALL_RISK_TAGS.map((tag) => {
                const active = selectedRisks.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleRisk(tag)}
                    className={`min-h-[36px] px-3 rounded-full border text-[12px] font-label font-semibold cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 rounded-md border border-light-outline-variant text-light-on-surface font-headline text-[14px] font-medium hover:bg-light-surface-container-low cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 rounded-md bg-light-primary text-light-on-primary font-headline text-[14px] font-medium hover:bg-light-primary-container cursor-pointer"
            >
              บันทึกผู้ป่วย
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
