import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:8080";

function StatCard({ label, value, icon, accent }) {
  return (
    <div className="stat-card" style={{ "--accent": accent }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <span className="stat-value">{value}</span>
        <span className="stat-label">{label}</span>
      </div>
    </div>
  );
}

function Badge({ status }) {
  const map = {
    PENDING: { label: "Pending", cls: "badge-pending" },
    COMPLETED: { label: "Completed", cls: "badge-success" },
    CANCELLED: { label: "Cancelled", cls: "badge-error" },
    PROCESSING: { label: "Processing", cls: "badge-info" },
  };
  const b = map[status?.toUpperCase()] || { label: status, cls: "badge-pending" };
  return <span className={`badge ${b.cls}`}>{b.label}</span>;
}

export default function AdminPanel() {
  const [tab, setTab] = useState("medicines");
  const [medicines, setMedicines] = useState([]);
  const [orders, setOrders] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stockEdit, setStockEdit] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const [m, o, a] = await Promise.all([
        axios.get(`${API}/medicines`),
        axios.get(`${API}/orders`),
        axios.get(`${API}/customers/refill-alerts`),
      ]);
      setMedicines(m.data || []);
      setOrders(o.data || []);
      setAlerts(a.data || []);
    } catch {
      // backend may not be running
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const updateStock = async (name) => {
    const qty = parseInt(stockEdit[name]);
    if (isNaN(qty)) return;
    try {
      await axios.patch(`${API}/medicines/${encodeURIComponent(name)}/stock?quantity=${qty}`);
      load();
      setStockEdit(prev => ({ ...prev, [name]: "" }));
    } catch {}
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await axios.patch(`${API}/orders/${id}/status?status=${status.toLowerCase()}`);
      load();
    } catch {}
  };

  const getPrice = (medicineName) =>
    medicines.find(m => m.name === medicineName)?.price ?? 0;

  const lowStock = medicines.filter(m => m.stock <= 10).length;
  const pendingOrders = orders.filter(o => o.status?.toLowerCase() === "pending").length;

  return (
    <div className="admin-wrap">
      {/* Stats row */}
      <div className="stats-row">
        <StatCard label="Total Medicines" value={medicines.length} accent="#10b981"
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>}
        />
        <StatCard label="Total Orders" value={orders.length} accent="#6366f1"
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>}
        />
        <StatCard label="Pending Orders" value={pendingOrders} accent="#f59e0b"
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
        />
        <StatCard label="Low Stock" value={lowStock} accent="#ef4444"
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>}
        />
      </div>

      {/* Refill alerts */}
      {alerts.length > 0 && (
        <div className="alert-banner">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <strong>{alerts.length} refill alert{alerts.length > 1 ? "s" : ""}</strong>
          {alerts.slice(0, 2).map((a, i) => (
            <span key={i} className="alert-pill">{a.customerName} — {a.medicineName}</span>
          ))}
        </div>
      )}

      {/* Sub-tabs */}
      <div className="admin-tabs">
        {["medicines", "orders"].map(t => (
          <button key={t} className={`admin-tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
        <button className="refresh-btn" onClick={load} disabled={loading}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={loading ? "spin" : ""}>
            <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
          </svg>
          Refresh
        </button>
      </div>

      {/* Medicines table */}
      {tab === "medicines" && (
        <div className="table-wrap">
          {medicines.length === 0 && !loading && (
            <div className="empty-state">No medicines found — is the backend running?</div>
          )}
          {medicines.length > 0 && (
            <table className="data-table">
              <thead>
                <tr><th>Medicine</th><th>Category</th><th>Price</th><th>Stock</th><th>Update Stock</th></tr>
              </thead>
              <tbody>
                {medicines.map(m => (
                  <tr key={m.name} className={m.stock <= 10 ? "row-warn" : ""}>
                    <td><strong>{m.name}</strong></td>
                    <td><span className="category-tag">{m.category || "General"}</span></td>
                    <td>₹{m.price}</td>
                    <td>
                      <span className={`stock-badge ${m.stock <= 10 ? "low" : "ok"}`}>
                        {m.stock}
                      </span>
                    </td>
                    <td>
                      <div className="stock-edit-row">
                        <input
                          type="number"
                          className="stock-input"
                          placeholder="qty"
                          value={stockEdit[m.name] || ""}
                          onChange={e => setStockEdit(prev => ({ ...prev, [m.name]: e.target.value }))}
                        />
                        <button className="update-btn" onClick={() => updateStock(m.name)}>Set</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Orders table */}
      {tab === "orders" && (
        <div className="table-wrap">
          {orders.length === 0 && !loading && (
            <div className="empty-state">No orders yet.</div>
          )}
          {orders.length > 0 && (
            <table className="data-table">
              <thead>
                <tr><th>#</th><th>Customer</th><th>Medicine</th><th>Qty</th><th>Total</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id}>
                    <td className="order-id">#{o.id}</td>
                    <td>{o.customerName}</td>
                    <td>{o.medicineName}</td>
                    <td>{o.quantity}</td>
                    <td>₹{(getPrice(o.medicineName) * o.quantity).toFixed(2)}</td>
                    <td><Badge status={o.status} /></td>
                    <td>
                      <select
                        className="status-select"
                        value={o.status?.toUpperCase()}
                        onChange={e => updateOrderStatus(o.id, e.target.value)}
                      >
                        <option value="PENDING">Pending</option>
                        <option value="PROCESSING">Processing</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}