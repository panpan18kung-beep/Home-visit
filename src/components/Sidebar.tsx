import {
  BarChart3,
  BriefcaseMedical,
  ClipboardPlus,
  CloudCheck,
  Home,
  Users,
} from 'lucide-react';
import { PHARMACIST_INFO } from '../data/initialPatients';
import type { NavTab } from '../types/patient';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'registry', label: 'หน้าแรก & รายชื่อ', icon: Home },
  { id: 'profile', label: 'โปรไฟล์ผู้ป่วย', icon: Users },
  { id: 'visit', label: 'บันทึกเยี่ยมบ้าน', icon: ClipboardPlus },
  { id: 'dashboard', label: 'Dashboard & 1-Page', icon: BarChart3 },
];

export function Sidebar({ activeTab, onSelectTab }: SidebarProps) {
  return (
    <aside className="no-print bg-light-surface-container-lowest border-b lg:border-b-0 lg:border-r border-light-outline-variant p-4 flex flex-col justify-between gap-6">
      <div className="flex flex-col gap-6">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <BriefcaseMedical className="w-[22px] h-[22px]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="font-headline text-[16px] leading-[24px] font-medium text-light-on-surface truncate">
              PharmCare Home
            </h1>
            <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant truncate">
              iPad Split-View
            </p>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav aria-label="เมนูหลัก" className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto">
          {NAV_ITEMS.map((nav) => {
            const Icon = nav.icon;
            const isActive = activeTab === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => onSelectTab(nav.id)}
                className={`flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-md text-left shrink-0 whitespace-nowrap transition-colors duration-100 cursor-pointer ${
                  isActive
                    ? 'bg-light-secondary-container text-light-on-secondary-container'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon
                  className="w-5 h-5 shrink-0"
                  strokeWidth={isActive ? 2.2 : 1.8}
                  aria-hidden="true"
                />
                <span className="font-headline text-[14px] leading-[20px] font-medium">
                  {nav.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Pharmacist Footer */}
      <div className="hidden lg:flex flex-col gap-2 pt-4 border-t border-light-outline-variant">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container w-fit">
          <CloudCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-label text-[12px] leading-[16px] font-semibold">
            พร้อมใช้งาน
          </span>
        </div>
        <p className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
          {PHARMACIST_INFO.name}
        </p>
        <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
          {PHARMACIST_INFO.facility}
        </p>
      </div>
    </aside>
  );
}
