import { useEffect, useMemo, useState } from 'react';
import { AddPatientModal } from './components/AddPatientModal';
import { DashboardSummaryView } from './components/DashboardSummaryView';
import { PatientListColumn } from './components/PatientListColumn';
import { PatientProfileView } from './components/PatientProfileView';
import { Sidebar } from './components/Sidebar';
import { VisitRecordView } from './components/VisitRecordView';
import {
  computeRedFlagReason,
  formatThaiTimestamp,
  INITIAL_PATIENTS,
} from './data/initialPatients';
import type {
  FilterTag,
  MedicationItem,
  NavTab,
  Patient,
  VisitRecord,
} from './types/patient';

const STORAGE_KEY = 'pharmcare_home_state_v1';

interface PersistedState {
  patients: Patient[];
  addedVisitsCount: number;
  addedDrpsCounts: Record<string, number>;
  resolvedSessionDelta: number;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        patients: INITIAL_PATIENTS,
        addedVisitsCount: 0,
        addedDrpsCounts: {},
        resolvedSessionDelta: 0,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (Array.isArray(parsed.patients) && parsed.patients.length > 0) {
      return {
        patients: parsed.patients,
        addedVisitsCount:
          typeof parsed.addedVisitsCount === 'number'
            ? parsed.addedVisitsCount
            : 0,
        addedDrpsCounts:
          parsed.addedDrpsCounts && typeof parsed.addedDrpsCounts === 'object'
            ? parsed.addedDrpsCounts
            : {},
        resolvedSessionDelta:
          typeof parsed.resolvedSessionDelta === 'number'
            ? parsed.resolvedSessionDelta
            : 0,
      };
    }
  } catch {
    // Fallback to initial seed patients if localStorage is unavailable or corrupt
  }
  return {
    patients: INITIAL_PATIENTS,
    addedVisitsCount: 0,
    addedDrpsCounts: {},
    resolvedSessionDelta: 0,
  };
}

export default function App() {
  const initialState = useMemo(() => loadInitialState(), []);

  const [patients, setPatients] = useState<Patient[]>(initialState.patients);
  const [addedVisitsCount, setAddedVisitsCount] = useState<number>(
    initialState.addedVisitsCount
  );
  const [addedDrpsCounts, setAddedDrpsCounts] = useState<Record<string, number>>(
    initialState.addedDrpsCounts
  );
  const [resolvedSessionDelta, setResolvedSessionDelta] = useState<number>(
    initialState.resolvedSessionDelta
  );

  const [activeTab, setActiveTab] = useState<NavTab>('registry');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<FilterTag>('ทั้งหมด');
  const [selectedHn, setSelectedHn] = useState<string>(
    initialState.patients[0]?.hn ?? '6401289'
  );
  const [showAddModal, setShowAddModal] = useState(false);

  // Persist changes to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        patients,
        addedVisitsCount,
        addedDrpsCounts,
        resolvedSessionDelta,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [patients, addedVisitsCount, addedDrpsCounts, resolvedSessionDelta]);

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return patients.filter((p) => {
      const matchTag =
        selectedTag === 'ทั้งหมด' || p.risks.includes(selectedTag);
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.hn.toLowerCase().includes(q) ||
        p.conditions.toLowerCase().includes(q);
      return matchTag && matchQ;
    });
  }, [patients, searchQuery, selectedTag]);

  const activePatient = useMemo(
    () => patients.find((p) => p.hn === selectedHn) ?? patients[0],
    [patients, selectedHn]
  );

  const handleSaveVisit = (hn: string, visit: VisitRecord) => {
    setPatients((prev) =>
      prev.map((p) => {
        if (p.hn !== hn) return p;
        return {
          ...p,
          lastVisit: visit.date,
          lastSummary: visit.summary,
          redFlagReason: computeRedFlagReason({
            inr: visit.inr,
            dtx: visit.dtx,
            sbp: visit.sbp,
          }),
          visits: [visit, ...p.visits],
        };
      })
    );

    setAddedVisitsCount((count) => count + 1);
    if (visit.drps.length > 0) {
      setAddedDrpsCounts((prev) => {
        const next = { ...prev };
        for (const drp of visit.drps) {
          next[drp] = (next[drp] ?? 0) + 1;
        }
        return next;
      });
    }
  };

  const handleAddComment = (hn: string, author: string, message: string) => {
    setPatients((prev) =>
      prev.map((p) => {
        if (p.hn !== hn) return p;
        return {
          ...p,
          teamComments: [
            {
              id: `tc-${Date.now()}`,
              author,
              role: 'ทีมสหวิชาชีพ',
              timestamp: formatThaiTimestamp(),
              message,
            },
            ...p.teamComments,
          ],
        };
      })
    );
  };

  const handleAddMedication = (hn: string, med: MedicationItem) => {
    setPatients((prev) =>
      prev.map((p) => {
        if (p.hn !== hn) return p;
        return {
          ...p,
          medications: [med, ...p.medications],
        };
      })
    );
  };

  const handleRemoveMedication = (hn: string, medId: string) => {
    setPatients((prev) =>
      prev.map((p) => {
        if (p.hn !== hn) return p;
        return {
          ...p,
          medications: p.medications.filter((m) => m.id !== medId),
        };
      })
    );
  };

  const handleToggleVisitResolved = (hn: string, visitId: string) => {
    let delta = 0;
    setPatients((prev) =>
      prev.map((p) => {
        if (p.hn !== hn) return p;
        return {
          ...p,
          visits: p.visits.map((v) => {
            if (v.id !== visitId) return v;
            const nextResolved = !v.resolved;
            const drpCount = v.drps.length;
            delta = nextResolved ? drpCount : -drpCount;
            return { ...v, resolved: nextResolved };
          }),
        };
      })
    );
    if (delta !== 0) {
      setResolvedSessionDelta((prev) => prev + delta);
    }
  };

  const handleAddPatient = (newPatient: Patient) => {
    setPatients((prev) => [newPatient, ...prev]);
    setSelectedHn(newPatient.hn);
    setSelectedTag('ทั้งหมด');
    setSearchQuery('');
    setActiveTab('profile');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[220px_1fr] print-only-full">
      <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="grid grid-cols-1 md:grid-cols-[330px_1fr] min-h-screen print-only-full">
        <PatientListColumn
          patients={patients}
          filteredPatients={filteredPatients}
          selectedHn={activePatient?.hn ?? ''}
          searchQuery={searchQuery}
          selectedTag={selectedTag}
          onSearchChange={setSearchQuery}
          onTagChange={setSelectedTag}
          onSelectPatient={setSelectedHn}
          onOpenAddModal={() => setShowAddModal(true)}
        />

        <section className="p-5 flex flex-col gap-5 bg-light-surface">
          {activePatient && (activeTab === 'registry' || activeTab === 'profile') && (
            <PatientProfileView
              patient={activePatient}
              showFullProfile={activeTab === 'profile'}
              onStartVisit={() => setActiveTab('visit')}
              onAddComment={handleAddComment}
              onAddMedication={handleAddMedication}
              onRemoveMedication={handleRemoveMedication}
              onToggleVisitResolved={handleToggleVisitResolved}
            />
          )}

          {activePatient && activeTab === 'visit' && (
            <VisitRecordView
              patient={activePatient}
              onSaveVisit={handleSaveVisit}
            />
          )}

          {activePatient && activeTab === 'dashboard' && (
            <DashboardSummaryView
              patient={activePatient}
              patients={patients}
              addedVisitsCount={addedVisitsCount}
              addedDrpsCounts={addedDrpsCounts}
              resolvedSessionDelta={resolvedSessionDelta}
            />
          )}
        </section>
      </main>

      <AddPatientModal
        open={showAddModal}
        existingHns={patients.map((p) => p.hn)}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddPatient}
      />
    </div>
  );
}
