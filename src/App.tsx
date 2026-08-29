import { useState } from 'react';
import { Landing } from './components/landing/Landing';
import { GenerationState } from './components/landing/GenerationState';
import { ErrorState } from './components/common/ErrorState';
import { ItineraryWorkspace } from './components/itinerary/ItineraryWorkspace';
import { useGeneration } from './hooks/useGeneration';
import { useItinerary } from './hooks/useItinerary';
import { useRefinement } from './hooks/useRefinement';
import type { Itinerary } from './types';
import { mockItinerary } from './data/mock';

function App() {
  const {
    itinerary,
    originalPrompt,
    setItinerary,
    updateStop,
    toggleStopCompletion,
    removeStop,
    addStop,
    reorderStops
  } = useItinerary();

  const [currentView, setCurrentView] = useState<'landing' | 'workspace'>('landing');
  const [lastSubmittedPrompt, setLastSubmittedPrompt] = useState('');

  // Generation Hook
  const { state: genState, progressText, error: genError, guidanceMessage, generate, reset: resetGen } = useGeneration(
    (data: Itinerary, prompt: string) => {
      setItinerary(data, prompt);
      setCurrentView('workspace');
    }
  );

  // Refinement Hook
  const { isRefining, refineError, refine, clearRefineError } = useRefinement(
    (updatedItinerary: Itinerary) => {
      setItinerary(updatedItinerary);
    }
  );

  const handleGenerate = (prompt: string) => {
    setLastSubmittedPrompt(prompt);
    generate(prompt);
  };

  const handleRegenerate = () => {
    const promptToUse = originalPrompt || lastSubmittedPrompt;
    if (promptToUse) {
      generate(promptToUse);
    }
  };

  const handleGoToNewTrip = () => {
    resetGen();
    setCurrentView('landing');
  };

  const handleContinueSaved = () => {
    resetGen();
    setCurrentView('workspace');
  };

  const handleRetryError = () => {
    if (lastSubmittedPrompt) {
      generate(lastSubmittedPrompt);
    }
  };

  const handleStartOverFromError = () => {
    resetGen();
    setCurrentView('landing');
  };

  const loadMock = () => {
    setItinerary(mockItinerary, '4 days in Manali with friends');
    setCurrentView('workspace');
  };

  // Full-page error state for initial generation failure
  if (genState === 'error' && genError && currentView === 'landing') {
    return (
      <ErrorState
        message={genError}
        onRetry={handleRetryError}
        onStartOver={handleStartOverFromError}
      />
    );
  }

  // Full-page loading state for initial trip generation from landing
  if (genState === 'loading' && currentView === 'landing') {
    return <GenerationState progressText={progressText} />;
  }

  // Active Workspace View
  if (currentView === 'workspace' && itinerary) {
    return (
      <>
        <ItineraryWorkspace
          itinerary={itinerary}
          onNewTrip={handleGoToNewTrip}
          onRegenerate={handleRegenerate}
          isRegenerating={genState === 'loading'}
          onRefine={(instruction) => refine(itinerary, instruction)}
          isRefining={isRefining}
          refineError={refineError}
          onClearRefineError={clearRefineError}
          onToggleComplete={toggleStopCompletion}
          onRemoveStop={removeStop}
          onReorderStops={reorderStops}
          onAddStop={addStop}
          onUpdateStop={updateStop}
        />

        {/* Non-destructive error toast if background regeneration fails */}
        {genState === 'error' && genError && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-50 text-red-700 px-5 py-3 rounded-xl border border-red-200 shadow-xl z-50 text-sm flex items-center gap-3">
            <span>Unable to regenerate itinerary. Your current trip is safe.</span>
            <button
              onClick={resetGen}
              className="font-medium underline hover:text-red-900"
            >
              Dismiss
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <Landing
        onGenerate={handleGenerate}
        savedItinerary={itinerary}
        onContinueSaved={handleContinueSaved}
        guidanceMessage={guidanceMessage}
        initialPrompt={lastSubmittedPrompt}
      />

      <button
        onClick={loadMock}
        className="fixed bottom-4 left-4 text-xs text-secondary/30 hover:text-secondary opacity-50 transition-opacity"
        title="Load mock data for development testing"
      >
        Load Mock Data
      </button>
    </>
  );
}

export default App;
