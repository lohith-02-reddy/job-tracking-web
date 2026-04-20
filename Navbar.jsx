import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdWork, MdBarChart, MdAdd } from 'react-icons/md';

export default function Navbar() {
  return (
    <nav className="glass-panel" style={{ 
      width: '250px', 
      height: '100vh', 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      padding: '2rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2.5rem',
      borderRight: '1px solid rgba(255,255,255,0.05)',
      borderRadius: '0',
      zIndex: 50
    }}>
      <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '0.5rem' }}>
        <div style={{ 
          background: 'var(--accent)', 
          padding: '0.5rem', 
          borderRadius: '8px', 
          display: 'flex',
          boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)'
        }}>
          <MdWork size={22} color="white" />
        </div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0, letterSpacing: '-0.02em' }}>SmartTracker</h1>
      </div>

      <div className="nav-links" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, paddingLeft: '0.5rem', marginBottom: '0.5rem' }}>Menu</p>
        <NavLink to="/dashboard" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <MdDashboard size={20} /> Dashboard
        </NavLink>
        <NavLink to="/applications" end className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <MdWork size={20} /> Applications
        </NavLink>
        <NavLink to="/analytics" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <MdBarChart size={20} /> Analytics
        </NavLink>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)'}}>Stay Organized</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.4 }}>Tracking applications effectively doubles your conversion rate.</p>
          <NavLink to="/applications/new" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            <MdAdd size={20} /> Add Job
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
