import { useState, useEffect } from 'react';
import { WorkoutTracker } from './components/WorkoutTracker';
import { WorkoutHistory } from './components/WorkoutHistory';
import { ExerciseLibrary } from './components/ExerciseLibrary';
import { InstallPrompt } from './components/InstallPrompt';
import { Dumbbell, History, Book } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'tracker' | 'history' | 'library'>('tracker');

  // Registrera Service Worker för PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('Service Worker registrerad:', registration);
        })
        .catch((error) => {
          console.log('Service Worker registrering misslyckades:', error);
        });
    }
  }, []);

  return (
    <div className="size-full bg-background">
      <div className="mx-auto max-w-4xl h-full flex flex-col">
        {/* Header */}
        <header className="px-4 py-6 border-b border-border">
          <h1 className="text-center">Min Träningsapp</h1>
          <p className="text-center text-muted-foreground mt-1">Håll koll på din styrketräning</p>
        </header>

        {/* Navigation Tabs */}
        <nav className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('tracker')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 transition-colors ${
              activeTab === 'tracker'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <Dumbbell className="size-5" />
            <span>Träna</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 transition-colors ${
              activeTab === 'history'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <History className="size-5" />
            <span>Historik</span>
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 transition-colors ${
              activeTab === 'library'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <Book className="size-5" />
            <span>Övningar</span>
          </button>
        </nav>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          {activeTab === 'tracker' && <WorkoutTracker />}
          {activeTab === 'history' && <WorkoutHistory />}
          {activeTab === 'library' && <ExerciseLibrary />}
        </main>
      </div>

      {/* PWA Install Prompt */}
      <InstallPrompt />
    </div>
  );
}
