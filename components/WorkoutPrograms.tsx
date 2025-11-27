'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { workoutSplits, type WorkoutSplit } from '@/data/workouts';

export default function WorkoutPrograms() {
  const [selectedSplit, setSelectedSplit] = useState<WorkoutSplit>(workoutSplits[0]);

  return (
    <section id="programs" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Workout <span className="text-red-600">Programs</span>
          </h2>
          <p className="text-neutral-400 text-lg">
            Select a split to view the complete workout
          </p>
        </motion.div>

        {/* Split Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {workoutSplits.map((split) => (
              <motion.button
                key={split.id}
                onClick={() => setSelectedSplit(split)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedSplit.id === split.id
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                    : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {split.name}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Workout Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSplit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-neutral-900 rounded-2xl p-6 sm:p-8 lg:p-10 border border-neutral-800"
          >
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-white mb-3">
                {selectedSplit.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedSplit.targetMuscles.map((muscle) => (
                  <span
                    key={muscle}
                    className="px-3 py-1 bg-red-600/20 text-red-500 rounded-full text-sm font-medium border border-red-600/30"
                  >
                    {muscle}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {selectedSplit.exercises.map((exercise, index) => (
                <motion.div
                  key={exercise.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-neutral-950 rounded-xl p-5 border border-neutral-800 hover:border-red-600/50 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-600/20 text-red-500 font-bold border border-red-600/30">
                        {index + 1}
                      </div>
                      <h4 className="text-lg font-semibold text-white">
                        {exercise.name}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-4 sm:gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-neutral-500">Sets:</span>
                        <span className="text-white font-semibold">
                          {exercise.sets}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-neutral-500">Reps:</span>
                        <span className="text-white font-semibold">
                          {exercise.reps}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-neutral-500">Rest:</span>
                        <span className="text-red-500 font-semibold">
                          {exercise.rest}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 p-6 bg-red-600/10 border border-red-600/30 rounded-xl"
            >
              <p className="text-neutral-300 text-center">
                <span className="text-red-500 font-semibold">Pro Tip:</span>{' '}
                Maintain proper form throughout each exercise. Rest adequately between
                sets and stay hydrated.
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
