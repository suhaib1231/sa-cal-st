import React, { useState } from 'react';
import RaftFoundation from './components/RaftFoundation.jsx';
import SlabWithBeams from './components/SlabWithBeams.jsx';

const TABS = [
  { id: "raft", label: "أساس الرفت", icon: "🏗️" },
  { id: "slab-beams", label: "سقف مع جسور", icon: "" },
];

function App() {
  const [tab, setTab] = useState("raft");

  return (
    <div className="app-root" dir="rtl">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-mark">SA</span>
            <div className="brand-text">
              <span className="brand-title">SA CAL ST</span>
              <span className="brand-sub">حاسبة حديد التسليح الاحترافية - ACI 318-19</span>
            </div>
          </div>
          <div className="header-tag">جدول قطع الحديد (BBS) + الأوزان بالطن</div>
        </div>
      </header>

      <nav className="tab-bar">
        {TABS.map((t) => (
          <button key={t.id} className={`tab-btn ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}>
            <span className="tab-icon">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>

      <main className="app-main">
        {tab === "raft" && <RaftFoundation />}
        {tab === "slab-beams" && <SlabWithBeams />}
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">SA CAL ST</span>
            <span className="footer-version">v2.0 - Professional Edition</span>
          </div>
          <div className="footer-developer">
            تطوير وتصميم: <strong>م. صهيب النعيمي</strong>
          </div>
          <div className="footer-disclaimer">
            الحسابات لأغراض التصميم التمهيدي وتقدير الكميات وفق ACI 318-19
            - يجب مراجعة مهندس إنشائي مرخّص قبل التنفيذ.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;