import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other'];
const icons = { Food: '◉', Transport: '↗', Shopping: '◇', Bills: '▤', Health: '+', Entertainment: '♫', Other: '·' };
const monthValue = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
const formatMoney = amount => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
const displayDate = date => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));

function TeddyScene() {
  const reduceMotion = useReducedMotion();
  const float = (distance, duration, delay = 0) => reduceMotion ? {} : {
    y: [0, -distance, 0],
    rotate: [0, 2, 0],
    transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' }
  };

  return <div className="hero-art" aria-label="A teddy bear floating with pink balloons">
    <span className="art-sparkle sparkle-one">✦</span><span className="art-sparkle sparkle-two">✧</span><span className="art-sparkle sparkle-three">✦</span>
    <svg className="teddy-illustration" viewBox="0 0 460 360" role="img" aria-labelledby="teddy-title">
      <title id="teddy-title">A sweet teddy bear holding pink balloons</title>
      <defs>
        <linearGradient id="bear-fur" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c88b65"/><stop offset="1" stopColor="#a86649"/></linearGradient>
        <linearGradient id="balloon-pink" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f5b7c0"/><stop offset="1" stopColor="#e98b9c"/></linearGradient>
        <linearGradient id="balloon-cream" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f8d9a9"/><stop offset="1" stopColor="#e9b878"/></linearGradient>
      </defs>
      <ellipse cx="235" cy="330" rx="105" ry="15" fill="#d9bdb0" opacity=".35"/>
      <path d="M198 151 C179 111 155 92 132 71 M235 144 C236 105 249 77 272 52 M267 154 C299 119 321 101 350 92" fill="none" stroke="#b88f82" strokeWidth="2" strokeLinecap="round"/>
      <motion.g animate={float(8, 3.7, .2)} style={{ transformOrigin: '132px 71px' }}>
        <ellipse cx="132" cy="51" rx="27" ry="35" fill="url(#balloon-pink)"/><path d="M132 85l-5 7 10 0z" fill="#e98b9c"/><ellipse cx="122" cy="40" rx="5" ry="9" fill="#fff" opacity=".48"/>
      </motion.g>
      <motion.g animate={float(11, 4.2, .8)} style={{ transformOrigin: '272px 52px' }}>
        <ellipse cx="272" cy="32" rx="25" ry="33" fill="url(#balloon-cream)"/><path d="M272 65l-5 7 10 0z" fill="#e9b878"/><ellipse cx="263" cy="22" rx="4" ry="8" fill="#fff" opacity=".55"/>
      </motion.g>
      <motion.g animate={float(9, 3.9, .5)} style={{ transformOrigin: '350px 92px' }}>
        <ellipse cx="350" cy="71" rx="28" ry="36" fill="url(#balloon-pink)"/><path d="M350 107l-5 7 10 0z" fill="#e98b9c"/><ellipse cx="340" cy="59" rx="5" ry="9" fill="#fff" opacity=".5"/>
      </motion.g>
      <motion.g animate={reduceMotion ? {} : { y: [0, -5, 0], transition: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' } }}>
        <ellipse cx="222" cy="279" rx="73" ry="67" fill="url(#bear-fur)"/>
        <ellipse cx="164" cy="231" rx="27" ry="36" fill="#b97756" transform="rotate(32 164 231)"/>
        <ellipse cx="279" cy="231" rx="27" ry="36" fill="#b97756" transform="rotate(-32 279 231)"/>
        <ellipse cx="177" cy="293" rx="29" ry="22" fill="#e7b18f"/><ellipse cx="267" cy="293" rx="29" ry="22" fill="#e7b18f"/>
        <ellipse cx="222" cy="178" rx="74" ry="69" fill="url(#bear-fur)"/>
        <circle cx="168" cy="130" r="26" fill="#b97756"/><circle cx="276" cy="130" r="26" fill="#b97756"/>
        <circle cx="168" cy="130" r="14" fill="#e5b09a"/><circle cx="276" cy="130" r="14" fill="#e5b09a"/>
        <ellipse cx="222" cy="197" rx="37" ry="28" fill="#f4d7bf"/>
        <ellipse cx="198" cy="174" rx="5" ry="7" fill="#4a3028"/><ellipse cx="246" cy="174" rx="5" ry="7" fill="#4a3028"/>
        <circle cx="196" cy="172" r="1.8" fill="#fff"/><circle cx="244" cy="172" r="1.8" fill="#fff"/>
        <ellipse cx="222" cy="190" rx="8" ry="6" fill="#5b392f"/><path d="M222 196q-7 8-13 0m13 0q7 8 13 0" fill="none" stroke="#5b392f" strokeWidth="2" strokeLinecap="round"/>
        <ellipse cx="183" cy="193" rx="10" ry="6" fill="#e89698" opacity=".55"/><ellipse cx="261" cy="193" rx="10" ry="6" fill="#e89698" opacity=".55"/>
        <path d="M195 231q27 18 54 0l-8 24h-38z" fill="#e88fa0"/><path d="M222 235l-10-8 10-8 10 8z" fill="#f6c96e"/>
      </motion.g>
      <path d="M222 321c-7-8-19-18-19-28 0-9 12-13 19-4 7-9 19-5 19 4 0 10-12 20-19 28z" fill="#e88fa0" opacity=".9"/>
    </svg>
    <span className="art-note">A little joy in every step <span>♥</span></span>
  </div>;
}

export default function App() {
  const [items, setItems] = useState([]);
  const [month, setMonth] = useState(monthValue());
  const [category, setCategory] = useState('All categories');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const requestId = useRef(0);
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food', date: new Date().toISOString().slice(0, 10), note: '' });

  async function load() {
    const id = ++requestId.current;
    setLoading(true); setError('');
    try {
      const params = new URLSearchParams({ month });
      if (category !== 'All categories') params.set('category', category);
      if (search.trim()) params.set('search', search.trim());
      const response = await fetch(`/api/expenses?${params}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not load expenses.');
      if (id === requestId.current) setItems(data);
    } catch (e) { if (id === requestId.current) setError(`${e.message} Is the API and MongoDB running?`); }
    finally { if (id === requestId.current) setLoading(false); }
  }
  useEffect(() => { load(); }, [month, category, search]);

  const total = useMemo(() => items.reduce((sum, item) => sum + item.amount, 0), [items]);
  const grouped = useMemo(() => items.reduce((acc, item) => {
    const key = new Date(item.date).toISOString().slice(0, 10);
    (acc[key] ||= []).push(item); return acc;
  }, {}), [items]);
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${month}-01T00:00:00Z`));

  async function addExpense(event) {
    event.preventDefault(); setSaving(true); setError('');
    try {
      const response = await fetch('/api/expenses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not save expense.');
      setMonth(form.date.slice(0, 7)); setCategory('All categories'); setSearch(''); setModal(false);
      setForm({ title: '', amount: '', category: 'Food', date: new Date().toISOString().slice(0, 10), note: '' });
      if (form.date.slice(0, 7) === month) await load();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  }
  async function removeExpense(id) {
    try {
      const response = await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
      const data = await response.json(); if (!response.ok) throw new Error(data.message);
      setItems(current => current.filter(item => item._id !== id));
    } catch (e) { setError(e.message || 'Could not remove expense.'); }
  }
  function changeMonth(offset) {
    const [year, m] = month.split('-').map(Number);
    setMonth(monthValue(new Date(year, m - 1 + offset, 1)));
  }

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-icon">B</span><span>BudgetBuddy<span className="brand-dot">.</span></span></a>
      <div className="topbar-right"><span className="date-chip"><span className="live-dot"/> PERSONAL FINANCE DASHBOARD</span><span className="currency-chip">₹ INR</span></div>
    </header>

    <section className="intro"><div className="intro-copy-block"><p className="eyebrow">YOUR PERSONAL FINANCE SPACE</p><h1>Small steps,<br/><em>brighter budgets.</em></h1><p className="intro-copy">A little care goes a long way. Keep your spending in view and make room for what makes you happy.</p><button className="primary-button" onClick={() => setModal(true)}><span className="plus">+</span> Add an expense</button></div><TeddyScene /></section>

    <section className="summary-grid">
      <article className="summary-card total-card"><div className="card-top"><span className="card-label">TOTAL SPENT</span><span className="round-mark">↗</span></div><div className="big-total">{formatMoney(total)}</div><div className="summary-bottom"><span>{monthLabel}</span><span className="subtle">{items.length} {items.length === 1 ? 'expense' : 'expenses'}</span></div><div className="sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
      <article className="summary-card"><div className="card-top"><span className="card-label">TOP CATEGORY</span><span className="category-stamp">✳</span></div><div className="category-total">{items.length ? (Object.entries(items.reduce((acc, x) => (acc[x.category] = (acc[x.category] || 0) + x.amount, acc), {})).sort((a,b) => b[1]-a[1])[0]?.[0] || '—') : '—'}</div><div className="summary-bottom"><span>Highest spend in this view</span><span className="subtle">✦</span></div></article>
    </section>

    <section className="activity-section"><div className="section-heading"><div><p className="eyebrow">TRANSACTION HISTORY</p><h2>Expense activity</h2></div><div className="month-switch"><button onClick={() => changeMonth(-1)} aria-label="Previous month">‹</button><span>{monthLabel}</span><button onClick={() => changeMonth(1)} aria-label="Next month">›</button></div></div>
      <div className="filter-bar"><label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search expenses" aria-label="Search expenses"/></label><select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category"><option>All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select><button className="filter-reset" onClick={() => { setCategory('All categories'); setSearch(''); setMonth(monthValue()); }}>Reset filters</button></div>
      {error && <div className="error-banner" role="alert">{error}<button onClick={load}>Retry</button></div>}
      {loading ? <div className="empty-state"><span className="loader"/>Loading your activity…</div> : Object.keys(grouped).length === 0 ? <div className="empty-state"><span className="empty-art">✳</span><h3>Nothing here just yet</h3><p>Add an expense to start seeing your spending take shape.</p><button className="text-button" onClick={() => setModal(true)}>Add your first expense <span>↗</span></button></div> : <div className="activity-list">{Object.entries(grouped).sort(([a],[b]) => b.localeCompare(a)).map(([day, expenses]) => <div className="day-group" key={day}><div className="day-label"><span>{displayDate(day)}</span><span>{formatMoney(expenses.reduce((sum, x) => sum + x.amount, 0))}</span></div>{expenses.map(item => <article className="expense-row" key={item._id}><div className={`expense-icon icon-${item.category.toLowerCase()}`}>{icons[item.category] || '·'}</div><div className="expense-name"><strong>{item.title}</strong><span>{item.note || item.category}</span></div><span className="row-category">{item.category}</span><strong className="row-amount">−{formatMoney(item.amount)}</strong><button className="delete-button" title="Delete expense" aria-label={`Delete ${item.title}`} onClick={() => removeExpense(item._id)}>×</button></article>)}</div>)}</div>}
    </section>
    <footer><span>BudgetBuddy<span className="brand-dot">.</span></span><span>Small steps. Better money habits.</span></footer>

    {modal && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) setModal(false); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><p className="eyebrow">A MOMENT OF AWARENESS</p><h2 id="modal-title">Add an expense</h2></div><button className="close-button" onClick={() => setModal(false)} aria-label="Close">×</button></div><form onSubmit={addExpense}><label>What was it for?<input required maxLength="80" placeholder="e.g. Coffee with Maya" value={form.title} onChange={e => setForm({...form, title: e.target.value})}/></label><div className="form-row"><label>Amount<input required type="number" min="0.01" max="1000000" step="0.01" placeholder="0.00" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})}/></label><label>Category<select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>{categories.map(c => <option key={c}>{c}</option>)}</select></label></div><label>Date<input required type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}/></label><label>Note <span className="optional">(optional)</span><textarea maxLength="240" rows="2" placeholder="Add a little detail…" value={form.note} onChange={e => setForm({...form, note: e.target.value})}/></label>{error && <div className="form-error" role="alert">{error}</div>}<button className="primary-button modal-submit" disabled={saving}>{saving ? 'Saving…' : 'Save expense'} <span>↗</span></button></form></section></div>}
  </main>;
}
