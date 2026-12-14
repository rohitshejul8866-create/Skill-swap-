/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motionConfig.ts';

export interface ToastNotice {
  id: string;
  kind: 'success' | 'error';
  message: string;
}

interface ToastBannerProps {
  toast: ToastNotice | null;
  onDismiss: () => void;
}

export function ToastBanner({ toast, onDismiss }: ToastBannerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className={`pointer-events-auto rounded-2xl p-4 flex items-start gap-3 shadow-2xl border-2 border-[#09090B] ${
              toast.kind === 'error'
                ? 'bg-red-100 text-red-900'
                : 'bg-[#D2E823] text-[#09090B]'
            }`}
          >
            {toast.kind === 'error' ? (
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-[#09090B] shrink-0 mt-0.5" />
            )}
            <p className="text-xs font-bold leading-relaxed flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="p-1 rounded-lg cursor-pointer text-[#09090B] hover:bg-black/10"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
