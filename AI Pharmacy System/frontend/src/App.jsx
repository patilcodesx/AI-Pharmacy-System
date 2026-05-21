import { useState } from "react";
import ChatInterface from "./components/ChatInterface";
import AdminPanel from "./components/AdminPanel";

const CUSTOMERS = ["Rahul Sharma", "Priya Patel", "Amit Kumar", "Sneha Rao"];

export default function App() {
  const [activeTab, setActiveTab] = useState("chat");
  const [customer, setCustomer] = useState("Rahul Sharma");

  const handleCustomerChange = (e) => {
    const val = e.target.value;
    setCustomer(val);
  };

  return (
    <div className="app-shell">
      {/* Ambient background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="main-card">
        {/* Header */}
        <header className="app-header">
          <div className="brand">
            <div className="brand-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h1 className="brand-name">PharmBot</h1>
              <p className="brand-sub">AI Pharmacy Intelligence</p>
            </div>
          </div>

          <div className="header-right">
            <div className="user-selector">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <select value={customer} onChange={handleCustomerChange}>
                {CUSTOMERS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </header>

        {/* Nav tabs */}
        <nav className="tab-nav">
          <button
            className={`tab-btn ${activeTab === "chat" ? "active" : ""}`}
            onClick={() => setActiveTab("chat")}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Chat
          </button>
          <button
            className={`tab-btn ${activeTab === "admin" ? "active" : ""}`}
            onClick={() => setActiveTab("admin")}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            Admin
          </button>
        </nav>

        {/* Content */}
        <main className="app-content">
          {activeTab === "chat"
            ? <ChatInterface customerName={customer} />
            : <AdminPanel />
          }
        </main>
      </div>
    </div>
  );
}