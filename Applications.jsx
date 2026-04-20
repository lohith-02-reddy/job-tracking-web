import React, { useState, useMemo } from 'react';
import { useApplications } from '../hooks/useApplications';
import JobCard from '../components/JobCard';
import { useDebounce } from '../hooks/useDebounce';
import { motion, AnimatePresence } from 'framer-motion';
import { MdSearch, MdFilterList } from 'react-icons/md';

const TABS = ['All', 'Applied', 'Interviewing', 'Offer', 'Rejected', 'Bookmarked'];

export default function Applications() {
  const { applications } = useApplications();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dateDesc'); // dateDesc, dateAsc, salaryDesc, companyAsc
  
  const debouncedSearch = useDebounce(searchQuery, 400);

  const filteredAndSortedApps = useMemo(() => {
    let result = [...applications];

    // Filter by Tab
    if (activeTab === 'Bookmarked') {
      result = result.filter(app => app.bookmarked);
    } else if (activeTab !== 'All') {
      result = result.filter(app => app.status === activeTab);
    }

    // Filter by Search
    if (debouncedSearch) {
      const lowerQuery = debouncedSearch.toLowerCase();
      result = result.filter(app => 
        app.company.toLowerCase().includes(lowerQuery) || 
        app.role.toLowerCase().includes(lowerQuery)
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'dateDesc') return new Date(b.appliedDate) - new Date(a.appliedDate);
      if (sortBy === 'dateAsc') return new Date(a.appliedDate) - new Date(b.appliedDate);
      if (sortBy === 'salaryDesc') return (b.salary || 0) - (a.salary || 0);
      if (sortBy === 'companyAsc') return a.company.localeCompare(b.company);
      return 0;
    });

    return result;
  }, [applications, activeTab, debouncedSearch, sortBy]);

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0 0 0.5rem 0', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Applications Pipeline</h2>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Manage and organize your job search.</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'none' }}>
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0.6rem 1.25rem',
              borderRadius: '999px',
              border: '1px solid',
              borderColor: activeTab === tab ? 'var(--accent)' : 'rgba(255,255,255,0.08)',
              background: activeTab === tab ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
              color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '0.9rem',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Constraints & Search */}
      <div className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 300px' }}>
          <MdSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} size={22} />
          <input 
            type="text" 
            placeholder="Search by company or role..." 
            className="input-field" 
            style={{ paddingLeft: '3rem', border: 'none', background: 'rgba(255,255,255,0.03)' }}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div style={{ width: '1px', height: '2rem', backgroundColor: 'rgba(255,255,255,0.1)' }} className="divider"></div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <MdFilterList color="var(--text-secondary)" size={22} />
          <select className="input-field" style={{ width: 'auto', border: 'none', background: 'rgba(255,255,255,0.03)' }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="dateDesc">Newest First</option>
            <option value="dateAsc">Oldest First</option>
            <option value="salaryDesc">Highest Salary</option>
            <option value="companyAsc">Company (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Grid List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', paddingBottom: '2rem' }}>
        <AnimatePresence>
          {filteredAndSortedApps.length > 0 ? (
            filteredAndSortedApps.map(app => (
              <JobCard key={app.id} job={app} />
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ gridColumn: '1 / -1', padding: '6rem 2rem', textAlign: 'center', color: 'var(--text-secondary)', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}
            >
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: 600 }}>No applications found</h3>
              <p>Try adjusting your search criteria or add a new job.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
