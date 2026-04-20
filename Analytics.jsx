import React, { useMemo } from 'react';
import { useApplications } from '../hooks/useApplications';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { format, parseISO } from 'date-fns';

export default function Analytics() {
  const { applications } = useApplications();

  const monthlyData = useMemo(() => {
    const counts = {};
    applications.forEach(app => {
      if (!app.appliedDate) return;
      const monthYear = format(parseISO(app.appliedDate), 'MMM yyyy');
      counts[monthYear] = (counts[monthYear] || 0) + 1;
    });
    
    return Object.keys(counts)
      .map(key => ({ name: key, Applications: counts[key], date: new Date(key) }))
      .sort((a, b) => a.date - b.date);
  }, [applications]);

  const pipelineData = useMemo(() => {
    const stats = {
      Applied: 0,
      Interviewing: 0,
      Offer: 0,
      Rejected: 0
    };
    applications.forEach(app => {
      if (stats[app.status] !== undefined) {
        stats[app.status]++;
      }
    });
    return [
      { name: 'Applied', Count: stats.Applied, color: '#3b82f6' },
      { name: 'Interviewing', Count: stats.Interviewing, color: '#eab308' },
      { name: 'Offer', Count: stats.Offer, color: '#22c55e' },
      { name: 'Rejected', Count: stats.Rejected, color: '#ef4444' }
    ];
  }, [applications]);

  return (
    <motion.div 
      className="page-container" 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
    >
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Analytics & Insights</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        
        {/* Monthly Applications Chart */}
        <div className="glass-panel" style={{ padding: '2rem', height: '400px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-primary)'}}>Applications by Month</h3>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={monthlyData} margin={{ top: 20, right: 30, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="Applications" fill="var(--accent)" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
               <p>No monthly data available.</p>
             </div>
          )}
        </div>

        {/* Pipeline Conversion */}
        <div className="glass-panel" style={{ padding: '2rem', height: '400px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-primary)'}}>Pipeline Breakdown</h3>
          {applications.length > 0 ? (
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={pipelineData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <YAxis dataKey="name" type="category" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="Count" radius={[0, 4, 4, 0]} barSize={32}>
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
               <p>No pipeline data available.</p>
             </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
