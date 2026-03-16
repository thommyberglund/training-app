import { useState, useEffect } from 'react';
import { Plus, Check, AlertCircle } from 'lucide-react';

interface Set {
  id: string;
  weight: number;
  reps: number;
  completed: boolean;
}

interface Exercise {
  id: string;
  name: string;
  sets: Set[];
  targetSets: number;
  targetReps: number;
}

const workoutPrograms = {
  workoutA: [
    { name: 'Bänkpress', targetSets: 5, targetReps: 5 },
    { name: 'Rodd', targetSets: 5, targetReps: 5 },
    { name: 'Rumänska marklyft', targetSets: 3, targetReps: 8 },
  ],
  workoutB: [
    { name: 'Överhuvdpress', targetSets: 5, targetReps: 5 },
    { name: 'Pulldowns/Chins', targetSets: 5, targetReps: 5 },
    { name: 'Bulgarska split squats', targetSets: 3, targetReps: 8 },
  ],
};

export function WorkoutTracker() {
  const [selectedProgram, setSelectedProgram] = useState<'workoutA' | 'workoutB'>('workoutA');
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [workoutStarted, setWorkoutStarted] = useState(false);

  useEffect(() => {
    const program = workoutPrograms[selectedProgram];
    const initialExercises: Exercise[] = program.map((exercise, index) => ({
      id: `ex-${index}`,
      name: exercise.name,
      targetSets: exercise.targetSets,
      targetReps: exercise.targetReps,
      sets: Array.from({ length: exercise.targetSets }, (_, i) => ({
        id: `set-${index}-${i}`,
        weight: 0,
        reps: 0,
        completed: false,
      })),
    }));
    setExercises(initialExercises);
  }, [selectedProgram]);

  const updateSet = (exerciseId: string, setId: string, field: 'weight' | 'reps', value: number) => {
    setExercises(exercises.map(ex =>
      ex.id === exerciseId
        ? {
            ...ex,
            sets: ex.sets.map(set =>
              set.id === setId ? { ...set, [field]: value } : set
            ),
          }
        : ex
    ));
  };

  const toggleSetComplete = (exerciseId: string, setId: string) => {
    setExercises(exercises.map(ex =>
      ex.id === exerciseId
        ? {
            ...ex,
            sets: ex.sets.map(set =>
              set.id === setId ? { ...set, completed: !set.completed } : set
            ),
          }
        : ex
    ));
  };

  const finishWorkout = () => {
    const workoutData = {
      date: new Date().toISOString(),
      program: selectedProgram,
      exercises: exercises,
    };

    const history = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    history.unshift(workoutData);
    localStorage.setItem('workoutHistory', JSON.stringify(history));

    setWorkoutStarted(false);
    alert('Träningspass sparat! Bra jobbat!');
  };

  if (!workoutStarted) {
    return (
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg border border-border p-6 mb-4">
            <h2 className="mb-4">Välj träningspass</h2>

            <div className="space-y-3 mb-6">
              <button
                onClick={() => setSelectedProgram('workoutA')}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  selectedProgram === 'workoutA'
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="font-medium mb-2">Pass A - Överkropp & Ben</div>
                <div className="text-sm text-muted-foreground">
                  Bänkpress, Rodd, Rumänska marklyft
                </div>
              </button>

              <button
                onClick={() => setSelectedProgram('workoutB')}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  selectedProgram === 'workoutB'
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="font-medium mb-2">Pass B - Överkropp & Ben</div>
                <div className="text-sm text-muted-foreground">
                  Överhuvdpress, Pulldowns/Chins, Bulgarska split squats
                </div>
              </button>
            </div>

            <div className="bg-accent/50 border border-border rounded-lg p-4 mb-4">
              <div className="flex gap-2 mb-2">
                <AlertCircle className="size-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium mb-1">Knävänligt alternativ</div>
                  <p className="text-sm text-muted-foreground">
                    Knäböj har ersatts med Rumänska marklyft och Bulgarska split squats som är mer skonsamma för knäna.
                    Dessa övningar bygger styrka i hela benen utan samma belastning på knäleden.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setWorkoutStarted(true)}
              className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              Starta träningspass
            </button>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="mb-3">Om 5x5-programmet</h3>
            <p className="text-sm text-muted-foreground mb-3">
              5x5 är ett klassiskt styrketräningsprogram där du utför 5 set med 5 repetitioner av varje övning.
              Målet är att gradvis öka vikten över tid för att bygga styrka i hela kroppen.
            </p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Träna 3 gånger per vecka (t.ex. Mån, Ons, Fre)</li>
              <li>• Alternera mellan Pass A och Pass B</li>
              <li>• Vila 2-3 minuter mellan tunga set</li>
              <li>• Öka vikten när du klarar 5x5 med god form</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="mb-2">
            {selectedProgram === 'workoutA' ? 'Pass A' : 'Pass B'}
          </h2>
          <p className="text-muted-foreground">
            {new Date().toLocaleDateString('sv-SE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="space-y-6 mb-6">
          {exercises.map((exercise) => (
            <div key={exercise.id} className="bg-card rounded-lg border border-border p-4">
              <h3 className="mb-4">{exercise.name}</h3>

              <div className="space-y-3">
                {exercise.sets.map((set, index) => (
                  <div key={set.id} className="flex items-center gap-3">
                    <div className="w-8 text-center text-muted-foreground">
                      {index + 1}
                    </div>

                    <input
                      type="number"
                      placeholder="Kg"
                      value={set.weight || ''}
                      onChange={(e) => updateSet(exercise.id, set.id, 'weight', Number(e.target.value))}
                      className="flex-1 px-3 py-2 bg-input-background rounded border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                    />

                    <span className="text-muted-foreground">×</span>

                    <input
                      type="number"
                      placeholder="Reps"
                      value={set.reps || ''}
                      onChange={(e) => updateSet(exercise.id, set.id, 'reps', Number(e.target.value))}
                      className="flex-1 px-3 py-2 bg-input-background rounded border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                    />

                    <button
                      onClick={() => toggleSetComplete(exercise.id, set.id)}
                      className={`p-2 rounded transition-colors ${
                        set.completed
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary text-secondary-foreground hover:bg-accent'
                      }`}
                    >
                      <Check className="size-5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-sm text-muted-foreground">
                Mål: {exercise.targetSets} set × {exercise.targetReps} reps
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setWorkoutStarted(false)}
            className="flex-1 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg hover:bg-accent transition-colors"
          >
            Avbryt
          </button>
          <button
            onClick={finishWorkout}
            className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            Slutför pass
          </button>
        </div>
      </div>
    </div>
  );
}
