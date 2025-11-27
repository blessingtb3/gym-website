'use client';

import { motion } from 'framer-motion';

const weeklySchedule = [
  { day: 'Monday', split: 'Legs', intensity: 'High' },
  { day: 'Tuesday', split: 'Back & Biceps', intensity: 'High' },
  { day: 'Wednesday', split: 'Rest / Active Recovery', intensity: 'Low' },
  { day: 'Thursday', split: 'Chest, Shoulders & Triceps', intensity: 'High' },
  { day: 'Friday', split: 'Back & Chest', intensity: 'High' },
  { day: 'Saturday', split: 'Arms', intensity: 'Medium' },
  { day: 'Sunday', split: 'Rest', intensity: 'Low' },
];

export default function WeeklyPlan() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Weekly <span className="text-red-600">Schedule</span>
          </h2>
          <p className="text-neutral-400 text-lg">
            Suggested training plan for the week
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          {weeklySchedule.map((item, index) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-neutral-900 rounded-xl p-5 border border-neutral-800 hover:border-red-600/50 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-red-600/20 text-red-500 font-bold border border-red-600/30">
                    {item.day.slice(0, 3)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.day}
                    </h3>
                    <p className="text-neutral-400 text-sm">{item.split}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                      item.intensity === 'High'
                        ? 'bg-red-600/20 text-red-500 border border-red-600/30'
                        : item.intensity === 'Medium'
                        ? 'bg-orange-600/20 text-orange-500 border border-orange-600/30'
                        : 'bg-green-600/20 text-green-500 border border-green-600/30'
                    }`}
                  >
                    {item.intensity}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 p-6 bg-neutral-900 border border-neutral-800 rounded-xl"
        >
          <h3 className="text-xl font-bold text-white mb-3">Training Notes</h3>
          <ul className="space-y-2 text-neutral-300">
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>Adjust intensity based on recovery and energy levels</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>Active recovery can include light cardio, stretching, or yoga</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>Prioritize sleep and nutrition for optimal results</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>Stay consistent and track your progress</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
