export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface WorkoutSplit {
  id: string;
  name: string;
  targetMuscles: string[];
  exercises: Exercise[];
}

export const workoutSplits: WorkoutSplit[] = [
  {
    id: 'legs',
    name: 'Legs',
    targetMuscles: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
    exercises: [
      {
        name: 'Barbell Squats',
        sets: 4,
        reps: '8-12',
        rest: '90-120s',
      },
      {
        name: 'Romanian Deadlifts',
        sets: 4,
        reps: '10-12',
        rest: '90s',
      },
      {
        name: 'Leg Press',
        sets: 3,
        reps: '12-15',
        rest: '60-90s',
      },
      {
        name: 'Walking Lunges',
        sets: 3,
        reps: '12 per leg',
        rest: '60s',
      },
      {
        name: 'Leg Curls',
        sets: 3,
        reps: '12-15',
        rest: '60s',
      },
      {
        name: 'Calf Raises',
        sets: 4,
        reps: '15-20',
        rest: '45-60s',
      },
    ],
  },
  {
    id: 'back-biceps',
    name: 'Back & Biceps',
    targetMuscles: ['Lats', 'Traps', 'Rhomboids', 'Biceps'],
    exercises: [
      {
        name: 'Pull-Ups',
        sets: 4,
        reps: '8-12',
        rest: '90s',
      },
      {
        name: 'Barbell Rows',
        sets: 4,
        reps: '8-10',
        rest: '90s',
      },
      {
        name: 'Lat Pulldowns',
        sets: 3,
        reps: '10-12',
        rest: '60-90s',
      },
      {
        name: 'Seated Cable Rows',
        sets: 3,
        reps: '10-12',
        rest: '60s',
      },
      {
        name: 'Face Pulls',
        sets: 3,
        reps: '12-15',
        rest: '60s',
      },
      {
        name: 'Barbell Bicep Curls',
        sets: 3,
        reps: '10-12',
        rest: '60s',
      },
      {
        name: 'Hammer Curls',
        sets: 3,
        reps: '10-12',
        rest: '60s',
      },
    ],
  },
  {
    id: 'back-chest',
    name: 'Back & Chest',
    targetMuscles: ['Lats', 'Pecs', 'Traps', 'Rhomboids'],
    exercises: [
      {
        name: 'Bench Press',
        sets: 4,
        reps: '8-10',
        rest: '90-120s',
      },
      {
        name: 'Deadlifts',
        sets: 4,
        reps: '6-8',
        rest: '120-180s',
      },
      {
        name: 'Incline Dumbbell Press',
        sets: 3,
        reps: '10-12',
        rest: '90s',
      },
      {
        name: 'T-Bar Rows',
        sets: 4,
        reps: '8-10',
        rest: '90s',
      },
      {
        name: 'Cable Flyes',
        sets: 3,
        reps: '12-15',
        rest: '60s',
      },
      {
        name: 'Wide-Grip Lat Pulldowns',
        sets: 3,
        reps: '10-12',
        rest: '60-90s',
      },
    ],
  },
  {
    id: 'arms',
    name: 'Arms',
    targetMuscles: ['Biceps', 'Triceps', 'Forearms'],
    exercises: [
      {
        name: 'Close-Grip Bench Press',
        sets: 4,
        reps: '8-10',
        rest: '90s',
      },
      {
        name: 'EZ-Bar Curls',
        sets: 4,
        reps: '10-12',
        rest: '60-90s',
      },
      {
        name: 'Overhead Tricep Extension',
        sets: 3,
        reps: '10-12',
        rest: '60s',
      },
      {
        name: 'Preacher Curls',
        sets: 3,
        reps: '10-12',
        rest: '60s',
      },
      {
        name: 'Tricep Rope Pushdowns',
        sets: 3,
        reps: '12-15',
        rest: '60s',
      },
      {
        name: 'Concentration Curls',
        sets: 3,
        reps: '10-12 per arm',
        rest: '60s',
      },
      {
        name: 'Diamond Push-Ups',
        sets: 3,
        reps: 'To failure',
        rest: '60s',
      },
    ],
  },
  {
    id: 'chest-shoulders-triceps',
    name: 'Chest, Shoulders & Triceps',
    targetMuscles: ['Pecs', 'Deltoids', 'Triceps'],
    exercises: [
      {
        name: 'Flat Barbell Bench Press',
        sets: 4,
        reps: '8-10',
        rest: '90-120s',
      },
      {
        name: 'Military Press',
        sets: 4,
        reps: '8-10',
        rest: '90s',
      },
      {
        name: 'Incline Dumbbell Press',
        sets: 3,
        reps: '10-12',
        rest: '90s',
      },
      {
        name: 'Lateral Raises',
        sets: 4,
        reps: '12-15',
        rest: '60s',
      },
      {
        name: 'Dips',
        sets: 3,
        reps: '10-12',
        rest: '90s',
      },
      {
        name: 'Front Raises',
        sets: 3,
        reps: '12-15',
        rest: '60s',
      },
      {
        name: 'Tricep Dips',
        sets: 3,
        reps: '12-15',
        rest: '60s',
      },
      {
        name: 'Cable Crossovers',
        sets: 3,
        reps: '12-15',
        rest: '60s',
      },
    ],
  },
];
