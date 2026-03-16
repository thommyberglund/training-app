import { Home, Building2, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Exercise {
  name: string;
  category: string;
  targetMuscles: string;
  equipment: 'gym' | 'home' | 'both';
  kneeImpact: 'low' | 'medium' | 'high';
  description: string;
  tips: string[];
  imageUrl?: string;
  videoUrl?: string;
  howTo: string[];
}

const exercises: Exercise[] = [
  {
    name: 'Bänkpress',
    category: 'Överkropp - Tryck',
    targetMuscles: 'Bröst, triceps, axlar',
    equipment: 'both',
    kneeImpact: 'low',
    description: 'Grundövning för överkroppsstyrka. Lägg dig på en bänk och pressa vikten rakt upp från bröstet.',
    imageUrl: 'https://images.unsplash.com/photo-1620188526357-ff08e03da266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg',
    howTo: [
      'Lägg dig på bänken med fötterna plant i golvet',
      'Grip stången lite bredare än axelbredd',
      'Spänn skulderbladens ihop och ner mot bänken',
      'Sänk stången kontrollerat till bröstet (vid bröstvårtan)',
      'Pressa upp explosivt tills armarna är raka',
      'Håll handlederna raka över armbågarna genom hela rörelsen'
    ],
    tips: [
      'Håll fötterna plant i golvet',
      'Spänn skulderbladens ihop',
      'Sänk stången till bröstet med kontroll',
      'Pressa upp explosivt'
    ]
  },
  {
    name: 'Rodd (Böjd)',
    category: 'Överkropp - Drag',
    targetMuscles: 'Rygg, biceps, bakre axlar',
    equipment: 'both',
    kneeImpact: 'low',
    description: 'Stå böjd framåt och dra vikten mot magen. Viktigt för ryggstyrka och balans.',
    imageUrl: 'https://images.unsplash.com/photo-1620188526357-ff08e03da266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/FWJR5Ve8bnQ',
    howTo: [
      'Stå med fötterna i höftbredd och böj dig framåt från höfterna',
      'Håll ryggen neutral (inte böjd) och knäna lätt böjda',
      'Grip stången eller hantlar med armarna raka',
      'Dra vikten mot nedre magen/bröstbenet genom att dra armbågarna bakåt',
      'Spänn skulderbladens ihop i toppositionen',
      'Sänk vikten kontrollerat tillbaka till startposition'
    ],
    tips: [
      'Håll ryggen rak',
      'Dra armbågarna bakåt och uppåt',
      'Spänn ryggmusklerna i toppositionen',
      'Kontrollerad nedåtgående fas'
    ]
  },
  {
    name: 'Rumänska marklyft',
    category: 'Ben & Höfter',
    targetMuscles: 'Baksida lår, rumpa, ländryggen',
    equipment: 'both',
    kneeImpact: 'low',
    description: 'Skonsam benövning som bygger styrka utan stark knäbelastning. Fokus på höftrörelse.',
    imageUrl: 'https://images.unsplash.com/photo-1620188526357-ff08e03da266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/JCXUYuzwNrM',
    howTo: [
      'Stå rakt med fötterna i höftbredd, håll stången framför låren',
      'Håll knäna lätt böjda (inte låsta) genom hela rörelsen',
      'Skjut höfterna bakåt och böj dig framåt från höfterna',
      'Sänk vikten längs benen tills du känner stretch i baksida lår',
      'Håll ryggen neutral och spänd genom hela rörelsen',
      'Pressa höfterna framåt för att återgå till startposition',
      'Spänn rumpa och baksida lår i toppositionen'
    ],
    tips: [
      'Håll ryggen neutral',
      'Knäna lätt böjda (inte låsta)',
      'Skjut höfterna bakåt',
      'Känn stretchen i bakside lår'
    ]
  },
  {
    name: 'Överhuvdpress',
    category: 'Överkropp - Tryck',
    targetMuscles: 'Axlar, triceps, övre bröst',
    equipment: 'both',
    kneeImpact: 'low',
    description: 'Pressa vikten rakt upp över huvudet. Kan göras stående eller sittande.',
    imageUrl: 'https://images.unsplash.com/photo-1772450014557-6830b289e354?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/2yjwXTZQDDI',
    howTo: [
      'Stå med fötterna i höftbredd eller sitt på bänk med ryggstöd',
      'Håll vikten i axelhöjd med händerna lite bredare än axelbredd',
      'Spänn mage, rumpa och core för stabilitet',
      'Pressa vikten rakt upp över huvudet',
      'Låt huvudet glida lite framåt när vikten passerat ansiktet',
      'Lås ut armarna helt i toppen',
      'Sänk kontrollerat tillbaka till axelhöjd'
    ],
    tips: [
      'Spänn magen och rumpan',
      'Pressa rakt upp',
      'Låt huvudet glida fram när vikten passerat',
      'Full rörelse ovanför huvudet'
    ]
  },
  {
    name: 'Pulldowns / Chins',
    category: 'Överkropp - Drag',
    targetMuscles: 'Rygg, biceps',
    equipment: 'gym',
    kneeImpact: 'low',
    description: 'Dra ned vikten mot bröstet eller gör pull-ups. Byggare av ryggsttyrka och bredd.',
    imageUrl: 'https://images.unsplash.com/photo-1750698544932-c7471990f1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/CAwf7n6Luuc',
    howTo: [
      'Sitt i lat pulldown-maskinen med låren under stödet',
      'Grip stången med händerna bredare än axelbredd',
      'Luta dig lätt bakåt (ca 10-15 grader)',
      'Dra stången ned mot övre bröstet genom att dra armbågarna ned och bakåt',
      'Spänn skulderbladens ihop i nedre positionen',
      'Håll bröstkorgen uppåt genom hela rörelsen',
      'Släpp upp kontrollerat till full armsträckning'
    ],
    tips: [
      'Dra armbågarna ned och bakåt',
      'Spänn skulderbladens ihop',
      'Håll bröstkorgen upp',
      'Kontrollerad uppåtgående fas'
    ]
  },
  {
    name: 'Bulgarska split squats',
    category: 'Ben',
    targetMuscles: 'Quadriceps, rumpa, balans',
    equipment: 'both',
    kneeImpact: 'low',
    description: 'Enbenig knäböjsvarinat med foten höjd bakom dig. Mindre knäbelastning än traditionell knäböj.',
    imageUrl: 'https://images.unsplash.com/photo-1750698544932-c7471990f1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/2C-uNgKwPLE',
    howTo: [
      'Ställ en bänk eller step ca 60 cm bakom dig',
      'Placera bakre fotens ovansida på bänken',
      'Främre foten ska vara tillräckligt långt fram (stora steglängd)',
      'Håll överkroppen relativt upprätt',
      'Sänk dig rakt nedåt genom att böja främre knät',
      'Gå ner tills främre låret är parallellt med golvet',
      'Pressa upp genom främre hälen tillbaka till start',
      'Avsluta alla reps på ett ben innan du byter'
    ],
    tips: [
      'Främre foten plant i golvet',
      'Bakre foten på bänk/step',
      'Sänk dig rakt ned',
      'Håll överkroppen relativt upprätt'
    ]
  },
  {
    name: 'Armhävningar',
    category: 'Överkropp - Tryck',
    targetMuscles: 'Bröst, triceps, axlar',
    equipment: 'home',
    kneeImpact: 'low',
    description: 'Kroppsviktsövning för överkroppen. Perfekt för hemmaträning.',
    imageUrl: 'https://images.unsplash.com/photo-1686247166156-0bca3e8b55d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/IODxDxX7oi4',
    howTo: [
      'Börja i plankposition med händerna i axelbredd',
      'Håll kroppen i en rak linje från huvud till hälar',
      'Spänn mage och rumpa för stabilitet',
      'Böj armbågarna och sänk bröstet mot golvet',
      'Håll armbågarna i ca 45 graders vinkel mot kroppen',
      'Sänk dig tills bröstet nästan nuddar golvet',
      'Pressa upp till startposition med kontroll'
    ],
    tips: [
      'Håll kroppen rak',
      'Händer i axelbredd',
      'Sänk bröstet till golvet',
      'Spänn magen'
    ]
  },
  {
    name: 'Hantelrodd',
    category: 'Överkropp - Drag',
    targetMuscles: 'Rygg, biceps',
    equipment: 'both',
    kneeImpact: 'low',
    description: 'Enarmig rodd med stöd. Bra för hemmaträning med hantlar.',
    imageUrl: 'https://images.unsplash.com/photo-1750521280541-bbf9d813a890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/pYcpY20QaE8',
    howTo: [
      'Placera vänster hand och vänster knä på en bänk för stöd',
      'Höger fot står stadigt i golvet',
      'Håll ryggen neutral och parallell med golvet',
      'Håll hanteln i höger hand med armen rak',
      'Dra hanteln upp mot höften genom att dra armbågen bakåt',
      'Spänn ryggmusklerna i toppositionen',
      'Sänk hanteln kontrollerat tillbaka',
      'Byt sida efter alla reps'
    ],
    tips: [
      'Stöd dig på bänk',
      'Dra hanteln mot höften',
      'Håll ryggen rak',
      'Rotera inte kroppen'
    ]
  },
  {
    name: 'Utfall',
    category: 'Ben',
    targetMuscles: 'Quadriceps, rumpa, balans',
    equipment: 'both',
    kneeImpact: 'medium',
    description: 'Ta stora steg framåt och sänk dig. Bra benövning för hemmaträning.',
    imageUrl: 'https://images.unsplash.com/photo-1750698544932-c7471990f1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/QOVaHwm-Q6U',
    howTo: [
      'Stå rakt med fötterna i höftbredd',
      'Ta ett stort steg framåt med ena foten',
      'Sänk dig genom att böja båda knäna',
      'Målet är att få båda knäna i ca 90 graders vinkel',
      'Bakre knät ska nästan röra golvet',
      'Håll överkroppen upprätt och mage spänd',
      'Pressa upp genom främre hälen',
      'Alternera ben eller gör alla reps på samma ben'
    ],
    tips: [
      'Stora steg',
      'Båda knäna i 90 grader',
      'Håll överkroppen upprätt',
      'Främre knät över foten'
    ]
  },
  {
    name: 'Goblet squat',
    category: 'Ben',
    targetMuscles: 'Hela benet, core',
    equipment: 'both',
    kneeImpact: 'medium',
    description: 'Håll en hantel framför bröstet och squat. Lättare på knäna än skivstångs-squat.',
    imageUrl: 'https://images.unsplash.com/photo-1675910518330-1843b4d03de1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/MeIiIdhvXT4',
    howTo: [
      'Håll en hantel eller kettlebell vertikalt mot bröstet',
      'Grip vikten med båda händerna under den övre plattan',
      'Stå med fötterna lite bredare än höftbredd',
      'Vrid ut tårna ca 15-30 grader',
      'Sätt dig bakåt och nedåt som om du skulle sätta dig på en stol',
      'Håll armbågarna pekande nedåt mellan benen',
      'Gå ner så långt du kan med god form (målet: lår parallella med golvet)',
      'Pressa upp genom hälarna tillbaka till start'
    ],
    tips: [
      'Hantel mot bröstet',
      'Armbågarna pekar ned',
      'Sätt dig bakåt och ned',
      'Håll bröstet upp'
    ]
  }
];

export function ExerciseLibrary() {
  const gymExercises = exercises.filter(e => e.equipment === 'gym' || e.equipment === 'both');
  const homeExercises = exercises.filter(e => e.equipment === 'home' || e.equipment === 'both');

  const KneeImpactBadge = ({ impact }: { impact: string }) => {
    const colors = {
      low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
      high: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
    };

    const labels = {
      low: 'Låg knäbelastning',
      medium: 'Måttlig knäbelastning',
      high: 'Hög knäbelastning'
    };

    return (
      <span className={`text-xs px-2 py-1 rounded ${colors[impact as keyof typeof colors]}`}>
        {labels[impact as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="mb-4">Övningsbibliotek</h2>

        <div className="bg-accent/50 border border-border rounded-lg p-4 mb-6 flex gap-3">
          <AlertCircle className="size-5 text-primary shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium mb-1">Knävänliga övningar</p>
            <p className="text-muted-foreground">
              Övningarna märkta med grön "Låg knäbelastning" är mest skonsamma för dina knän.
            </p>
          </div>
        </div>

        {/* Gym övningar */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="size-5" />
            <h3>Gymövningar</h3>
          </div>

          <div className="space-y-3">
            {gymExercises.map((exercise, index) => (
              <details key={index} className="bg-card rounded-lg border border-border overflow-hidden group">
                <summary className="px-4 py-4 cursor-pointer hover:bg-accent/50 transition-colors list-none">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium mb-1">{exercise.name}</div>
                      <div className="text-sm text-muted-foreground mb-2">{exercise.targetMuscles}</div>
                      <KneeImpactBadge impact={exercise.kneeImpact} />
                    </div>
                    <div className="text-muted-foreground group-open:rotate-180 transition-transform">
                      ▼
                    </div>
                  </div>
                </summary>

                <div className="px-4 pb-4 border-t border-border mt-2 pt-4">
                  {exercise.videoUrl ? (
                    <div className="mb-4">
                      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                        <iframe
                          src={exercise.videoUrl}
                          className="absolute top-0 left-0 w-full h-full rounded-lg"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title={`Video: ${exercise.name}`}
                        />
                      </div>
                    </div>
                  ) : exercise.imageUrl ? (
                    <div className="mb-4">
                      <ImageWithFallback
                        src={exercise.imageUrl}
                        alt={exercise.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                  ) : null}

                  <p className="text-sm mb-4">{exercise.description}</p>

                  <div className="text-sm mb-4">
                    <div className="font-medium mb-2">Så här genomför du övningen:</div>
                    <ol className="space-y-2 text-muted-foreground">
                      {exercise.howTo.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex gap-2">
                          <span className="font-medium text-primary shrink-0">{stepIndex + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="text-sm">
                    <div className="font-medium mb-2">Snabbtips:</div>
                    <ul className="space-y-1 text-muted-foreground">
                      {exercise.tips.map((tip, tipIndex) => (
                        <li key={tipIndex}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Hemmaövningar */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Home className="size-5" />
            <h3>Hemmaövningar</h3>
          </div>

          <div className="space-y-3">
            {homeExercises.map((exercise, index) => (
              <details key={index} className="bg-card rounded-lg border border-border overflow-hidden group">
                <summary className="px-4 py-4 cursor-pointer hover:bg-accent/50 transition-colors list-none">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium mb-1">{exercise.name}</div>
                      <div className="text-sm text-muted-foreground mb-2">{exercise.targetMuscles}</div>
                      <KneeImpactBadge impact={exercise.kneeImpact} />
                    </div>
                    <div className="text-muted-foreground group-open:rotate-180 transition-transform">
                      ▼
                    </div>
                  </div>
                </summary>

                <div className="px-4 pb-4 border-t border-border mt-2 pt-4">
                  {exercise.videoUrl ? (
                    <div className="mb-4">
                      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                        <iframe
                          src={exercise.videoUrl}
                          className="absolute top-0 left-0 w-full h-full rounded-lg"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title={`Video: ${exercise.name}`}
                        />
                      </div>
                    </div>
                  ) : exercise.imageUrl ? (
                    <div className="mb-4">
                      <ImageWithFallback
                        src={exercise.imageUrl}
                        alt={exercise.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                  ) : null}

                  <p className="text-sm mb-4">{exercise.description}</p>

                  <div className="text-sm mb-4">
                    <div className="font-medium mb-2">Så här genomför du övningen:</div>
                    <ol className="space-y-2 text-muted-foreground">
                      {exercise.howTo.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex gap-2">
                          <span className="font-medium text-primary shrink-0">{stepIndex + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="text-sm">
                    <div className="font-medium mb-2">Snabbtips:</div>
                    <ul className="space-y-1 text-muted-foreground">
                      {exercise.tips.map((tip, tipIndex) => (
                        <li key={tipIndex}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
