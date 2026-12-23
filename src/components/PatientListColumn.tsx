import { AlertTriangle, Plus, Search } from 'lucide-react';
import { FILTER_TAGS, type FilterTag, type Patient } from '../types/patient';
import { PatientAvatar } from './PatientAvatar';

interface PatientListColumnProps {
  patients: Patient[];
  filteredPatients: Patient[];
  selectedHn: string;
  searchQuery: string;
  selectedTag: FilterTag;
  onSearchChange: (q: string) => void;
  onTagChange: (tag: FilterTag) => void;
  onSelectPatient: (hn: string) => void;
  onOpenAddModal: () => void;
}

export function PatientListColumn({
  patients,
  filteredPatients,
  selectedHn,
  searchQuery,
  selectedTag,
  onSearchChange,
  onTagChange,
  onSelectPatient,
  onOpenAddModal,
}: PatientListColumnProps) {
  const redFlagPatients = patients.filter((p) => Boolean(p.redFlagReason));

  const formatShortName = (fullName: string) => fullName.split(' ')[0];

  return (
    <section
      aria-label="รายชื่อผู้ป่วย"
      className="no-print border-b md:border-b-0 md:border-r border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-3"
    >
      {/* Red Flag Compact Alert */}
      {redFlagPatients.length > 0 && (
        <div
          role="alert"
          className="p-3 rounded-md bg-light-error-container text-light-on-error-container border border-light-error flex items-start gap-2"
        >
          <AlertTriangle
            className="w-[18px] h-[18px] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="font-body text-[12px] leading-[18px]">
            <strong className="font-semibold">
              Red Flag ({redFlagPatients.length}):
            </strong>{' '}
            {redFlagPatients.map((p, idx) => (
              <span key={p.hn}>
                <button
                  type="button"
                  onClick={() => onSelectPatient(p.hn)}
                  className="underline decoration-light-error/50 underline-offset-2 hover:decoration-light-error font-medium cursor-pointer"
                >
                  {formatShortName(p.name)} ({p.redFlagReason})
                </button>
                {idx < redFlagPatients.length - 1 ? ', ' : ''}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Search Input */}
      <div className="relative flex items-center">
        <Search
          aria-hidden="true"
          className="absolute left-3 w-5 h-5 text-light-on-surface-variant pointer-events-none"
        />
        <input
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          type="search"
          placeholder="ค้นหาชื่อ, HN หรือโรค..."
          aria-label="ค้นหาชื่อ HN หรือโรค"
          className="w-full min-h-[44px] pl-10 pr-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-[13px] text-light-on-surface placeholder:text-light-outline"
        />
      </div>

      {/* Tag Filters + Add Patient Button */}
      <div className="flex flex-wrap items-center gap-1.5">
        {FILTER_TAGS.map((tag) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onTagChange(tag)}
              className={`min-h-[36px] px-3 py-1 rounded-full border text-[12px] leading-[16px] font-label font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer ${
                isSelected
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
              }`}
            >
              {tag}
            </button>
          );
        })}
        <button
          type="button"
          onClick={onOpenAddModal}
          className="ml-auto inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-md border border-dashed border-light-primary text-light-primary bg-light-surface-container-lowest hover:bg-light-secondary-container/40 text-[12px] font-label font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          aria-label="เพิ่มผู้ป่วยใหม่"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>เพิ่ม</span>
        </button>
      </div>

      {/* Patient Cards List */}
      <div className="flex flex-col gap-2.5">
        {filteredPatients.length === 0 ? (
          <div className="p-5 rounded-lg border border-dashed border-light-outline-variant bg-light-surface-container-lowest text-center flex flex-col items-center gap-2">
            <p className="font-body text-[14px] text-light-on-surface-variant">
              ไม่พบผู้ป่วยที่ตรงกับเงื่อนไขการค้นหา
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onTagChange('ทั้งหมด');
              }}
              className="min-h-[36px] px-3 py-1 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-[12px] font-semibold cursor-pointer"
            >
              ล้างตัวกรอง
            </button>
          </div>
        ) : (
          filteredPatients.map((p) => {
            const isSelected = p.hn === selectedHn;
            return (
              <button
                key={p.hn}
                type="button"
                onClick={() => onSelectPatient(p.hn)}
                className={`w-full text-left p-3.5 rounded-lg border flex items-start gap-3 transition-colors duration-100 cursor-pointer ${
                  isSelected
                    ? 'bg-light-surface-container-lowest border-light-primary ring-2 ring-light-primary/20'
                    : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <PatientAvatar src={p.avatar} name={p.name} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-headline text-[16px] leading-[24px] font-medium text-light-on-surface truncate">
                      {p.name}
                    </p>
                    {p.redFlagReason && (
                      <span className="font-mono text-[11px] font-medium text-light-error shrink-0 tabular-nums">
                        {p.redFlagReason}
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums">
                    HN {p.hn} • {p.age} ปี
                  </p>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {p.risks.map((risk) => {
                      const isHighRisk =
                        risk === 'Warfarin' || risk === 'High-Alert Drugs';
                      return (
                        <span
                          key={risk}
                          className={`font-label text-[12px] leading-[16px] font-semibold px-2 py-0.5 rounded-full ${
                            isHighRisk
                              ? 'bg-light-error-container text-light-on-error-container'
                              : 'bg-light-secondary-container text-light-on-secondary-container'
                          }`}
                        >
                          {risk}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Patient Count Summary */}
      <p className="mt-auto pt-2 text-[12px] font-body text-light-on-surface-variant tabular-nums">
        แสดง {filteredPatients.length} จาก {patients.length} ราย
      </p>
    </section>
  );
}
