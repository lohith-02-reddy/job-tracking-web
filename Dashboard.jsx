import React, { useMemo } from 'react';
import { useApplications } from '../hooks/useApplications';
import { motion } from 'framer-motion';
import { MdWork, MdEventAvailable, MdCheckCircle, MdCancel } from 'react-icons/md';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function Dashboard() {
  const { applications } = useApplications();

  const stats = useMemo(() => {
    return {
      total: applications.length,
      interviewing: applications.filter(a => a.status === 'Interviewing').length,
      offers: applications.filter(a => a.status === 'Offer').length,
      rejected: applications.filter(a => a.status === 'Rejected').length,
    };
  }, [applications]);

  const pieData = useMemo(() => {
    const counts = applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    }, {});
    return Object.keys(counts).map(key => ({ name: key, value: counts[key] }));
  }, [applications]);

  const COLORS = {
    'Applied': '#3b82f6',
    'Interviewing': '#eab308',
    'Offer': '#22c55e',
    'Rejected': '#ef4444'
  };

  const StatCard = ({ title, value, icon, color }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
      <div style={{ backgroundColor: `${color}20`, color: color, padding: '1rem', borderRadius: '12px' }}>
        {icon}
      </div>
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</p>
        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.25rem 0 0 0', color: 'var(--text-primary)' }}>{value}</h3>
      </div>
    </div>
  );

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
    >
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Dashboard</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <StatCard title="Total Applied" value={stats.total} icon={<MdWork size={32} />} color="#3b82f6" />
        <StatCard title="Interviewing" value={stats.interviewing} icon={<MdEventAvailable size={32} />} color="#eab308" />
        <StatCard title="Offers" value={stats.offers} icon={<MdCheckCircle size={32} />} color="#22c55e" />
        <StatCard title="Rejected" value={stats.rejected} icon={<MdCancel size={32} />} color="#ef4444" />
      </div>

      <div className="glass-panel" style={{ padding: '2rem', height: '400px', width: '100%', maxWidth: '800px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)'}}>Application Stages Overview</h3>
        {applications.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="45%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#8884d8'} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Legend verticalAlign="bottom" height={36} wrapperStyle={{ paddingTop: '20px' }} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
            <p>No data to display. Add some applications to see your pipeline stages.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
