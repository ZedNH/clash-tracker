import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';
import { generatePresetLevels } from './data/cocData';
import { HERO_EQUIPMENT } from './data/equipmentAndItems';
import { getTownHallImage, getEntityImage, getResourceImage } from './utils/cocImages';
import { checkGitHubForUpdate } from './utils/appUpdater';
import MaxLevelsTab from './components/MaxLevelsTab';
import VillagePlannerTab from './components/VillagePlannerTab';
import ClanWarTab from './components/ClanWarTab';
import EquipmentOreTab from './components/EquipmentOreTab';
import ToolsAndArmyTab from './components/ToolsAndArmyTab';
import JsonImportModal from './components/JsonImportModal';
import ItemDetailModal from './components/ItemDetailModal';
import UpdateModal from './components/UpdateModal';

const STORAGE_KEY = 'clashforge_state_v2';

function buildDefaultEquipmentState() {
  const obj = {};
  for (const eq of HERO_EQUIPMENT) {
    obj[eq.id] = {
      current: eq.tier === 'S' ? 12 : 6,
      target: eq.tier === 'S' ? eq.sweetSpot : 6,
    };
  }
  return obj;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('planner');
  const [importOpen, setImportOpen] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [toast, setToast] = useState('');

  const [updateState, setUpdateState] = useState({
    local: { version: '1.0.0', buildNumber: 1 },
    remote: null,
    hasUpdate: false,
    checking: false,
  });

  const runUpdateCheck = useCallback(async (openIfFound = false) => {
    setUpdateState((prev) => ({ ...prev, checking: true }));
    const res = await checkGitHubForUpdate();
    setUpdateState({ ...res, checking: false });
    if (openIfFound && res.hasUpdate) {
      setUpdateModalOpen(true);
    }
  }, []);

  useEffect(() => {
    runUpdateCheck(true);
  }, [runUpdateCheck]);

  const [villageState, setVillageState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.villageTH && parsed.levels) return parsed;
      }
    } catch {
      // ignore
    }
    return {
      playerTag: '#MYVILLAGE',
      villageTH: 16,
      explorerTH: 19,
      builders: 5,
      levels: generatePresetLevels(16, 'mid_th'),
      equipmentState: buildDefaultEquipmentState(),
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(villageState));
    } catch {
      // ignore
    }
  }, [villageState]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleChangeVillageTH = (newTH) => {
    setVillageState((prev) => ({
      ...prev,
      villageTH: newTH,
      levels: generatePresetLevels(newTH, 'prev_max'),
    }));
    showToast(`Switched village to Town Hall ${newTH}`);
  };

  const handleApplyPreset = (condition) => {
    setVillageState((prev) => ({
      ...prev,
      levels: generatePresetLevels(prev.villageTH, condition),
    }));
    showToast('Updated village levels');
  };

  const handleUpdateLevel = (entityId, newLvl) => {
    setVillageState((prev) => ({
      ...prev,
      levels: { ...prev.levels, [entityId]: newLvl },
    }));
  };

  const handleUpdateEquipment = (eqId, current, target) => {
    setVillageState((prev) => ({
      ...prev,
      equipmentState: {
        ...prev.equipmentState,
        [eqId]: { current, target },
      },
    }));
  };

  const handleImportSuccess = (imported) => {
    if (imported.clashForgeBackup) {
      setVillageState((prev) => ({
        ...prev,
        villageTH: imported.villageTH || prev.villageTH,
        builders: imported.builders || prev.builders,
        levels: imported.levels || prev.levels,
        equipmentState: imported.equipmentState || prev.equipmentState,
      }));
      showToast('Backup restored!');
      return;
    }

    setVillageState((prev) => {
      const nextEq = { ...prev.equipmentState };
      if (imported.equipmentLevels) {
        for (const [eqId, lvl] of Object.entries(imported.equipmentLevels)) {
          const prevTarget = nextEq[eqId]?.target || lvl;
          nextEq[eqId] = { current: lvl, target: Math.max(lvl, prevTarget) };
        }
      }
      return {
        ...prev,
        playerTag: imported.playerTag,
        villageTH: imported.th,
        explorerTH: imported.th,
        levels: imported.levels,
        equipmentState: nextEq,
      };
    });

    showToast(`Imported TH${imported.th} Village (${imported.playerTag})`);
    setActiveTab('planner');
  };

  const tabs = [
    { id: 'planner', label: 'My Upgrades', shortLabel: 'Upgrades', img: getEntityImage('builders_hut', 5) },
    { id: 'maxlevels', label: 'TH Max Levels', shortLabel: 'Max Lv', img: getTownHallImage(villageState.explorerTH) },
    { id: 'clanwar', label: 'War Attacks', shortLabel: 'War', img: getEntityImage('dragon', 1) },
    { id: 'equipment', label: 'Equipment Ores', shortLabel: 'Ores', img: getResourceImage('Starry') },
    { id: 'tools', label: 'Army & Medals', shortLabel: 'Army', img: getEntityImage('root_rider', 1) },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f5f7] pb-20 md:pb-6">
      {/* Clean Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 pt-[env(safe-area-inset-top)]">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedItem({ type: 'townhall', th: villageState.villageTH })}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <img
              src={getTownHallImage(villageState.villageTH)}
              alt="Logo"
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
            />
            <div className="text-left">
              <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight block leading-none">
                Clash Tracker
              </span>
              <span className="text-[10px] font-semibold text-slate-500">TH1 – TH19</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <img src={tab.img} alt="" className="w-5 h-5 object-contain" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Update Checker + Mobile TH */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                runUpdateCheck(false);
                setUpdateModalOpen(true);
              }}
              className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition ${
                updateState.hasUpdate
                  ? 'bg-amber-500 text-white border-amber-500 animate-pulse'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
              title="Check for App Updates"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{updateState.hasUpdate ? 'Update Ready' : 'Updates'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedItem({ type: 'townhall', th: villageState.villageTH })}
              className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
            >
              <span>TH{villageState.villageTH}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Native-Style Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 grid grid-cols-5 px-1 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-lg">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 rounded-xl transition cursor-pointer ${
                active ? 'text-slate-900 font-extrabold bg-amber-50' : 'text-slate-500 font-medium'
              }`}
            >
              <img src={tab.img} alt="" className="w-5 h-5 object-contain" />
              <span className="text-[10px] mt-0.5 truncate">{tab.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-5 right-4 z-40 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-lg">
          {toast}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3.5 sm:px-4 py-4 sm:py-6">
        {activeTab === 'planner' && (
          <VillagePlannerTab
            villageTH={villageState.villageTH}
            onChangeTH={handleChangeVillageTH}
            levels={villageState.levels}
            onUpdateLevel={handleUpdateLevel}
            onApplyPreset={handleApplyPreset}
            builders={villageState.builders}
            onChangeBuilders={(b) => setVillageState((p) => ({ ...p, builders: b }))}
            onOpenImport={() => setImportOpen(true)}
            onOpenItem={setSelectedItem}
          />
        )}

        {activeTab === 'maxlevels' && (
          <MaxLevelsTab
            selectedTH={villageState.explorerTH}
            onSelectTH={(th) => setVillageState((p) => ({ ...p, explorerTH: th }))}
            onOpenItem={setSelectedItem}
          />
        )}

        {activeTab === 'clanwar' && (
          <ClanWarTab
            villageTH={villageState.villageTH}
            onOpenItem={setSelectedItem}
          />
        )}

        {activeTab === 'equipment' && (
          <EquipmentOreTab
            equipmentState={villageState.equipmentState}
            onUpdateEquipment={handleUpdateEquipment}
            onOpenItem={setSelectedItem}
          />
        )}

        {activeTab === 'tools' && (
          <ToolsAndArmyTab
            villageTH={villageState.villageTH}
            builders={villageState.builders}
            onOpenItem={setSelectedItem}
          />
        )}
      </main>

      {/* JSON Import Modal */}
      <JsonImportModal
        isOpen={importOpen}
        onClose={() => setImportOpen(false)}
        onImportSuccess={handleImportSuccess}
        currentVillageState={villageState}
      />

      {/* Universal Clickable Item Detail Popup */}
      <ItemDetailModal
        selectedItem={selectedItem}
        onClose={() => setSelectedItem(null)}
        villageTH={villageState.villageTH}
        onChangeVillageTH={handleChangeVillageTH}
        levels={villageState.levels}
        onUpdateLevel={handleUpdateLevel}
        equipmentState={villageState.equipmentState}
        onUpdateEquipment={handleUpdateEquipment}
      />

      {/* In-App GitHub Update Modal */}
      <UpdateModal
        isOpen={updateModalOpen}
        onClose={() => setUpdateModalOpen(false)}
        updateState={updateState}
        onRecheck={() => runUpdateCheck(false)}
      />
    </div>
  );
}
