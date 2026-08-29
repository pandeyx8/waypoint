import React, { useState, useEffect } from 'react';
import type { Stop } from '../../types';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';

interface StopFormDialogProps {
  initialData?: Stop;
  onClose: () => void;
  onSubmit: (stop: Stop) => void;
}

export const StopFormDialog: React.FC<StopFormDialogProps> = ({ initialData, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<Partial<Stop>>({
    title: '',
    time: '09:00',
    type: 'activity',
    durationMinutes: 60,
    description: '',
    location: '',
    ...initialData
  });

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.time) {
      onSubmit(formData as Stop);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-lg bg-surface rounded-2xl shadow-xl border border-border p-4 sm:p-6 overflow-y-auto max-h-[92vh]"
      >
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-primary">
            {initialData ? 'Edit Stop' : 'Add Stop'}
          </h2>
          <button 
            type="button"
            onClick={onClose}
            className="p-1.5 text-secondary hover:text-primary rounded-full hover:bg-border/30 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="col-span-1 sm:col-span-2">
              <label className="block text-xs sm:text-sm font-medium text-secondary mb-1">Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                className="w-full bg-background border border-border rounded-xl px-3 py-2 text-xs sm:text-sm text-primary focus:outline-none focus:border-accent"
                placeholder="e.g. Visit the museum"
              />
            </div>
            
            <div>
              <label className="block text-xs sm:text-sm font-medium text-secondary mb-1">Time (HH:MM)</label>
              <input
                type="time"
                required
                value={formData.time}
                onChange={e => setFormData({...formData, time: e.target.value})}
                className="w-full bg-background border border-border rounded-xl px-3 py-2 text-xs sm:text-sm text-primary focus:outline-none focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-secondary mb-1">Type</label>
              <select
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value as any})}
                className="w-full bg-background border border-border rounded-xl px-3 py-2 text-xs sm:text-sm text-primary focus:outline-none focus:border-accent"
              >
                <option value="activity">Activity</option>
                <option value="dining">Dining</option>
                <option value="transport">Transport</option>
                <option value="accommodation">Accommodation</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-secondary mb-1">Duration (min)</label>
              <input
                type="number"
                min="0"
                value={formData.durationMinutes}
                onChange={e => setFormData({...formData, durationMinutes: parseInt(e.target.value) || 0})}
                className="w-full bg-background border border-border rounded-xl px-3 py-2 text-xs sm:text-sm text-primary focus:outline-none focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-secondary mb-1">Location</label>
              <input
                type="text"
                value={formData.location || ''}
                onChange={e => setFormData({...formData, location: e.target.value})}
                className="w-full bg-background border border-border rounded-xl px-3 py-2 text-xs sm:text-sm text-primary focus:outline-none focus:border-accent"
                placeholder="Optional"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-medium text-secondary mb-1">Description</label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full bg-background border border-border rounded-xl px-3 py-2 text-xs sm:text-sm text-primary focus:outline-none focus:border-accent resize-none"
              placeholder="What will you do there?"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-border mt-4 sm:mt-6">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 text-xs sm:text-sm text-secondary hover:text-primary font-medium transition-colors text-center"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto bg-primary text-surface px-6 py-2 rounded-xl text-xs sm:text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Save
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
