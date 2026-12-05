import React, { useState } from 'react';
import { Wallet, Smartphone, Wifi, Lightbulb, Tv, GraduationCap, History, ShieldCheck, Menu, X, ArrowUpRight } from 'lucide-react';

const services = [
  { name: 'Buy Airtime', detail: 'Top up any supported network', icon: Smartphone },
  { name: 'Buy Data', detail: 'Purchase mobile data bundles', icon: Wifi },
  { name: 'Electricity', detail: 'Pay supported electricity bills', icon: Lightbulb },
  { name: 'Cable TV', detail: 'Renew TV subscriptions', icon: Tv },
  { name: 'Exam Services', detail: 'WAEC, NECO, JAMB and more', icon: GraduationCap },
  { name: 'Transactions', detail: 'View your payment history', icon: History },
];

export default function App() {
  const [active, setActive] = useState('Overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const nav = ['Overview', 'Airtime', 'Data', 'Electricity', 'Cable TV', 'Exam Services', 'Transactions'];

  function chooseService(name) {
    setActive(name);
    setNotice(`${name} interface selected. Live transactions will be enabled after provider and payment integrations are configured.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark">R</div><span>Rowpay<span className="brand-accent">9ja</span></span><button className="close-menu" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={20}/></button></div>
      <p className="nav-label">MENU</p>
      {nav.map(item => <button key={item} className={`nav-link ${active === item ? 'selected' : ''}`} onClick={() => {setActive(item);setMenuOpen(false);setNotice('')}}>{item}</button>)}
      <div className="sidebar-bottom"><ShieldCheck size={18}/><span>Secure payments<br/><small>Security setup pending</small></span></div>
    </aside>
    {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation"/>}
    <main className="main">
      <header className="topbar"><button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu/></button><div className="breadcrumb">Dashboard <span>/</span> {active}</div><div className="profile"><div className="avatar">R</div><span>Guest account</span></div></header>
      <section className="content">
        <div className="welcome-row"><div><p className="eyebrow">WELCOME TO ROWPAY9JA</p><h1>{active === 'Overview' ? 'Your payments, simplified.' : active}</h1><p className="muted">A simple way to manage everyday digital payments in Nigeria.</p></div><div className="status-pill"><span/> Development preview</div></div>
        {notice && <div className="notice">{notice}</div>}
        <div className="wallet-card"><div className="wallet-top"><span><Wallet size={18}/> Wallet balance</span><span className="demo-tag">DEMO</span></div><div className="balance">₦0.00</div><p>Wallet funding is not connected yet.</p><button className="light-button" onClick={() => setNotice('Wallet funding will be connected after Paystack onboarding and secure server-side setup.')}>How to fund wallet <ArrowUpRight size={16}/></button></div>
        <div className="section-heading"><div><h2>Our services</h2><p className="muted">Choose a service to get started</p></div></div>
        <div className="service-grid">{services.map(({name,detail,icon:Icon}) => <button className="service-card" key={name} onClick={() => chooseService(name)}><div className="service-icon"><Icon size={22}/></div><div className="service-copy"><strong>{name}</strong><small>{detail}</small></div><ArrowUpRight className="arrow" size={18}/></button>)}</div>
        <div className="notice info"><ShieldCheck size={18}/><span><strong>Important:</strong> This is an early interface preview. It does not accept money or deliver airtime, data, bills or exam services yet. We will add verified providers, authentication, transaction records and payment security before any live launch.</span></div>
        <footer>© {new Date().getFullYear()} Rowpay9ja. Built for Nigeria.</footer>
      </section>
    </main>
  </div>;
}
