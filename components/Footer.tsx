'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 py-8 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto text-center"
      >
        <p className="text-neutral-400 mb-2">
          Peer programmed by{' '}
          <span className="text-red-500 font-semibold">Imaad</span> &{' '}
          <span className="text-red-500 font-semibold">Blessing</span> for{' '}
          <span className="text-red-500 font-semibold">Imaad</span> &{' '}
          <span className="text-red-500 font-semibold">Ebrahim</span> 💪🏽
        </p>
        <p className="text-neutral-500 text-sm">
          © {new Date().getFullYear()} Train Together. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}
