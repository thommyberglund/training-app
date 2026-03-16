import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';

interface WorkoutRecord {
  date: string;
  program: string;
  exercises: Array<{
    name: string;
    sets: Array<{
      weight: number;
      reps: number;
      completed: boolean;
    }>;
  }>;
}

export function WorkoutHistory() {
  const [history, setHistory] = useState<WorkoutRecord[]>([]);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('workoutHistory');
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  }, []);

  const deleteWorkout = (index: number) => {
    if (confirm('Är du säker på att du vill ta bort detta träningspass?')) {
      const updated = history.filter((_, i) => i !== index);
      setHistory(updated);
      localStorage.setItem('workoutHistory', JSON.stringify(updated));
      if (expandedIndex === index) {
        setExpandedIndex(null);
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('sv-SE', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('sv-SE', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (history.length === 0) {
    return (
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <h2 className="mb-2">Ingen historik än</h2>
            <p className="text-muted-foreground">
              Dina genomförda träningspass kommer att visas här
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="mb-6">Träningshistorik</h2>

        <div className="space-y-3">
          {history.map((workout, index) => (
            <div key={index} className="bg-card rounded-lg border border-border overflow-hidden">
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full px-4 py-4 flex items-center justify-between hover:bg-accent/50 transition-colors"
              >
                <div className="text-left">
                  <div className="font-medium">
                    {workout.program === 'workoutA' ? 'Pass A' : 'Pass B'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {formatDate(workout.date)} • {formatTime(workout.date)}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteWorkout(index);
                    }}
                    className="p-2 text-destructive hover:bg-destructive/10 rounded transition-colors"
                  >
                    <Trash2 className="size-4" />
                  </button>
                  {expandedIndex === index ? (
                    <ChevronUp className="size-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="size-5 text-muted-foreground" />
                  )}
                </div>
              </button>

              {expandedIndex === index && (
                <div className="px-4 pb-4 space-y-4">
                  {workout.exercises.map((exercise, exIndex) => (
                    <div key={exIndex}>
                      <h4 className="mb-2">{exercise.name}</h4>
                      <div className="space-y-1">
                        {exercise.sets.map((set, setIndex) => (
                          <div
                            key={setIndex}
                            className={`flex items-center gap-3 px-3 py-2 rounded ${
                              set.completed ? 'bg-accent' : 'bg-muted/30'
                            }`}
                          >
                            <div className="w-8 text-sm text-muted-foreground">
                              {setIndex + 1}
                            </div>
                            <div className="flex-1 text-sm">
                              {set.weight} kg × {set.reps} reps
                            </div>
                            {set.completed && (
                              <div className="text-xs text-primary">✓</div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
