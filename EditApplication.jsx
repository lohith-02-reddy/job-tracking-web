import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const schema = yup.object({
  company: yup.string().required('Company Name is required'),
  role: yup.string().required('Role is required'),
  location: yup.string(),
  salary: yup.number()
    .transform((value, originalValue) => String(originalValue).trim() === '' ? null : value)
    .nullable()
    .typeError('Salary must be a number'),
  platform: yup.string(),
  status: yup.string().required('Status is required'),
  appliedDate: yup.date().required('Applied Date is required').typeError('Invalid date'),
  interviewDate: yup.date()
    .transform((value, originalValue) => String(originalValue).trim() === '' ? null : value)
    .nullable().typeError('Invalid date'),
  notes: yup.string()
}).required();

export default function EditApplication() {
  const { id } = useParams();
  const { applications, updateApplication } = useApplications();
  const navigate = useNavigate();

  const application = applications.find(app => app.id === id);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  useEffect(() => {
    if (application) {
      reset({
        ...application,
        appliedDate: application.appliedDate ? new Date(application.appliedDate).toISOString().split('T')[0] : '',
        interviewDate: application.interviewDate ? new Date(application.interviewDate).toISOString().split('T')[0] : '',
      });
    } else {
      toast.error('Application not found');
      navigate('/applications');
    }
  }, [application, reset, navigate]);

  const onSubmit = (data) => {
    const domain = data.company.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
    const submissionData = {
      ...data,
      logoUrl: application.logoUrl && application.company === data.company ? application.logoUrl : `https://logo.clearbit.com/${domain}`,
      appliedDate: data.appliedDate.toISOString(),
      interviewDate: data.interviewDate ? data.interviewDate.toISOString() : null,
    };

    updateApplication(id, submissionData);
    toast.success('Job application updated successfully!');
    navigate('/applications');
  };

  if (!application) return null;

  return (
    <motion.div 
      className="page-container" 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass-panel" style={{ padding: '2.5rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '2rem', color: 'var(--text-primary)' }}>
          Edit Job Application
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Company Name *</label>
            <input {...register("company")} className="input-field" placeholder="e.g. Google" />
            <p style={{ color: 'var(--status-rejected)', fontSize: '0.75rem', margin: 0, minHeight: '1rem' }}>{errors.company?.message}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Job Role *</label>
            <input {...register("role")} className="input-field" placeholder="e.g. Frontend Engineer" />
            <p style={{ color: 'var(--status-rejected)', fontSize: '0.75rem', margin: 0, minHeight: '1rem' }}>{errors.role?.message}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Location</label>
            <input {...register("location")} className="input-field" placeholder="e.g. Remote, San Francisco" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Salary Range</label>
            <input type="number" {...register("salary")} className="input-field" placeholder="e.g. 120000" />
            <p style={{ color: 'var(--status-rejected)', fontSize: '0.75rem', margin: 0, minHeight: '1rem' }}>{errors.salary?.message}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Application Platform</label>
            <input {...register("platform")} className="input-field" placeholder="e.g. LinkedIn, Company Site" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Status *</label>
            <select {...register("status")} className="input-field" style={{ appearance: 'none', background: 'rgba(15, 23, 42, 0.5) url("data:image/svg+xml;utf8,<svg fill=%\'%2394a3b8\' height=\'24\' viewBox=\'0 0 24 24\' width=\'24\' xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M7 10l5 5 5-5z\'/></svg>") no-repeat right 10px center' }}>
              <option value="Applied">Applied</option>
              <option value="Interviewing">Interviewing</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Applied Date *</label>
            <input type="date" {...register("appliedDate")} className="input-field" style={{ colorScheme: 'dark' }} />
            <p style={{ color: 'var(--status-rejected)', fontSize: '0.75rem', margin: 0, minHeight: '1rem' }}>{errors.appliedDate?.message}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Interview Date</label>
            <input type="date" {...register("interviewDate")} className="input-field" style={{ colorScheme: 'dark' }} />
            <p style={{ color: 'var(--status-rejected)', fontSize: '0.75rem', margin: 0, minHeight: '1rem' }}>{errors.interviewDate?.message}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', gridColumn: '1 / -1' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Notes</label>
            <textarea {...register("notes")} className="input-field" rows="4" placeholder="Any additional details..."></textarea>
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
            <button type="button" onClick={() => navigate(-1)} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ minWidth: '150px' }}>Save Changes</button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
