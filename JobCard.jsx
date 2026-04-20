import React from 'react';
import { motion } from 'framer-motion';
import { MdLocationOn, MdAttachMoney, MdBusinessCenter, MdBookmark, MdBookmarkBorder, MdDelete, MdEdit } from 'react-icons/md';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';

export default function JobCard({ job }) {
  const navigate = useNavigate();
  const { toggleBookmark, deleteApplication } = useApplications();

  const getStatusColor = (status) => {
    switch(status) {
      case 'Applied': return 'var(--status-applied)';
      case 'Interviewing': return 'var(--status-interviewing)';
      case 'Offer': return 'var(--status-offer)';
      case 'Rejected': return 'var(--status-rejected)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <motion.div 
      className="glass-panel job-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', overflow: 'hidden' }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', backgroundColor: getStatusColor(job.status) }} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {job.logoUrl ? (
            <img src={job.logoUrl} alt={job.company} style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'contain', backgroundColor: 'white', padding: '4px' }} onError={(e) => e.target.style.display = 'none'} />
          ) : (
            <div style={{ width: '48px', height: '48px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MdBusinessCenter size={24} color="var(--text-secondary)" />
            </div>
          )}
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, margin: 0, color: 'var(--text-primary)' }}>{job.role}</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>{job.company}</p>
          </div>
        </div>
        <button 
          onClick={() => toggleBookmark(job.id)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: job.bookmarked ? 'var(--status-interviewing)' : 'var(--text-secondary)', padding: '0.25rem' }}
        >
          {job.bookmarked ? <MdBookmark size={24} /> : <MdBookmarkBorder size={24} />}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
        {job.location && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <MdLocationOn size={16} /> {job.location}
          </div>
        )}
        {job.salary && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <MdAttachMoney size={16} /> {Number(job.salary).toLocaleString()}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <MdBusinessCenter size={16} /> {job.platform || 'Direct'}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)' }}>Applied</span>
          <span style={{ fontSize: '0.85rem' }}>{format(new Date(job.appliedDate), 'MMM dd, yyyy')}</span>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span style={{ 
            padding: '0.25rem 0.75rem', 
            borderRadius: '999px', 
            fontSize: '0.75rem', 
            fontWeight: 600,
            backgroundColor: `${getStatusColor(job.status)}20`,
            color: getStatusColor(job.status),
            border: `1px solid ${getStatusColor(job.status)}40`
          }}>
            {job.status}
          </span>
        </div>
      </div>
      
      {/* Hidden Hover Actions */}
      <div className="job-card-actions" style={{ position: 'absolute', top: '1rem', right: '3rem', display: 'flex', gap: '0.5rem', opacity: 0, transition: 'opacity 0.2s', zIndex: 10 }}>
        <button onClick={() => navigate(`/applications/${job.id}`)} className="btn btn-secondary" style={{ padding: '0.4rem', borderRadius: '6px' }} title="Edit">
          <MdEdit size={16} />
        </button>
        <button onClick={() => { if(window.confirm('Delete application?')) deleteApplication(job.id); }} className="btn btn-secondary" style={{ padding: '0.4rem', borderRadius: '6px', color: 'var(--status-rejected)' }} title="Delete">
          <MdDelete size={16} />
        </button>
      </div>
    </motion.div>
  );
}
