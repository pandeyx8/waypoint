import React from 'react';
import type { Trip } from '../../types';
import { Clock, IndianRupee, Tag, ArrowLeft } from 'lucide-react';

interface TripHeaderProps {
  trip: Trip;
  onNewTrip: () => void;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export const TripHeader: React.FC<TripHeaderProps> = ({ trip, onNewTrip, onRegenerate, isRegenerating }) => {
  return (
    <div className="bg-surface border-b border-border sticky top-0 z-20">
      <div className="max-w-3xl mx-auto px-4 py-3.5 sm:py-5 md:px-6">
        {/* Top actions */}
        <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-5">
          <button
            type="button"
            onClick={onNewTrip}
            className="text-secondary hover:text-primary flex items-center gap-1.5 text-xs sm:text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>New trip</span>
          </button>

          <button
            type="button"
            onClick={onRegenerate}
            disabled={isRegenerating}
            className="text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-lg border border-border text-primary hover:bg-border/30 transition-colors disabled:opacity-50 flex-shrink-0"
          >
            {isRegenerating ? 'Regenerating...' : 'Regenerate'}
          </button>
        </div>

        {/* Title and summary */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-primary mb-2 sm:mb-2.5 break-words [overflow-wrap:anywhere] leading-tight">
          {trip.destination}
        </h1>
        <p className="text-secondary text-xs sm:text-sm md:text-base mb-4 sm:mb-5 max-w-2xl break-words [overflow-wrap:anywhere] leading-relaxed">
          {trip.summary}
        </p>

        <div className="flex flex-wrap gap-2.5 sm:gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5 text-secondary">
            <Clock className="w-3.5 h-3.5 flex-shrink-0 text-secondary/80" />
            <span>{trip.durationDays} days</span>
          </div>

          {trip.estimatedBudget && (
            <div className="flex items-center gap-1.5 text-secondary">
              <IndianRupee className="w-3.5 h-3.5 flex-shrink-0 text-secondary/80" />
              <span>{trip.estimatedBudget.amount.toLocaleString()} {trip.estimatedBudget.currency}</span>
            </div>
          )}

          {trip.travelStyle && trip.travelStyle.length > 0 && (
            <div className="flex items-center gap-1.5 text-secondary">
              <Tag className="w-3.5 h-3.5 flex-shrink-0 text-secondary/80" />
              <span className="capitalize">{trip.travelStyle.join(', ')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
