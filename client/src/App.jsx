import { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
const API = 'http://localhost:5000/api/expenses';

export default function App() {
  const [expenses, setExpenses] = useState(() => JSON.parse(localStorage.getItem('exp') || '[]'));
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food', date: '' });
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const saveLocal = (list) => { setExpenses(list); localStorage.setItem('exp', JSON.stringify(list)); };

  const load = async () => {
    try { const r = await axios.get(API); setExpenses(r.data); }
    catch { /* keep local */ }
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const item = { _id: Date.now().toString(), title: form.title, amount: Number(form.amount), category: form.category, date: form.date || new Date().toISOString() };
    try { await axios.post(API, { title: form.title, amount: Number(form.amount), category: form.category }); load(); }
    catch { saveLocal([item, ...expenses]); }
    setForm({ title: '', amount: '', category: 'Food', date: '' });
  };

  const del = async (id) => {
    try { await axios.delete(`${API}/${id}`); load(); }
    catch { saveLocal(expenses.filter(e => e._id !== id)); }
  };

  const filtered = useMemo(() => expenses.filter(e =>
    (filter === 'All' || e.category === filter) &&
    e.title.toLowerCase().includes(search.toLowerCase())
  ), [expenses, filter, search]);

  const total = filtered.reduce((s, e) => s + e.amount, 0);
  const byCat = expenses.reduce((acc, e) => { acc[e.category] = (acc[e.category] || 0) + e.amount; return acc; }, {});

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#e2e8f0', padding: 24, fontFamily: 'Inter, system-ui' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <h1 style={{ fontSize: 32, marginBottom: 4 }}>SpendWise</h1>
        <p style={{ color: '#94a3b8', marginBottom: 24 }}>Track, filter and analyze your expenses</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 12, marginBottom: 24 }}>
          <div style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
            <div style={{ color: '#94a3b8', fontSize: 12 }}>Total (filtered)</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>${total.toFixed(2)}</div>
          </div>
          {Object.entries(byCat).map(([k, v]) => (
            <div key={k} style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
              <div style={{ color: '#94a3b8', fontSize: 12 }}>{k}</div>
              <div style={{ fontSize: 20, fontWeight: 600 }}>${v.toFixed(2)}</div>
            </div>
          ))}
        </div>

        <form onSubmit={submit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16, background: '#1e293b', padding: 16, borderRadius: 12 }}>
          <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required style={inp} />
          <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required style={inp} />
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={inp}>
            <option>Food</option><option>Transport</option><option>Bills</option><option>Shopping</option><option>Other</option>
          </select>
          <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inp} />
          <button style={{ background: '#3b82f6', color: '#fff', border: 0, padding: '8px 16px', borderRadius: 8, cursor: 'pointer' }}>Add</button>
        </form>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <input placeholder="Search" value={search} onChange={e => setSearch(e.target.value)} style={{ ...inp, flex: 1 }} />
          <select value={filter} onChange={e => setFilter(e.target.value)} style={inp}>
            <option>All</option><option>Food</option><option>Transport</option><option>Bills</option><option>Shopping</option><option>Other</option>
          </select>
        </div>

        <div style={{ background: '#1e293b', borderRadius: 12, overflow: 'hidden' }}>
          {filtered.length === 0 && <div style={{ padding: 24, color: '#94a3b8' }}>No expenses</div>}
          {filtered.map(e => (
            <div key={e._id} style={{ display: 'flex', justifyContent: 'space-between', padding: 12, borderBottom: '1px solid #334155' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{e.title}</div>
                <div style={{ fontSize: 12, color: '#94a3b8' }}>{e.category} · {new Date(e.date).toLocaleDateString()}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontWeight: 700 }}>${Number(e.amount).toFixed(2)}</span>
                <button onClick={() => del(e._id)} style={{ background: '#ef4444', color: '#fff', border: 0, padding: '4px 8px', borderRadius: 6, cursor: 'pointer' }}>✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const inp = { background: '#0f172a', color: '#e2e8f0', border: '1px solid #334155', padding: '8px 10px', borderRadius: 8 };
