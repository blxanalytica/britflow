import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Shield, Cloud, CheckSquare } from "lucide-react";

const workflowStages = [
  { text: "Analyzing your request…", duration: 1200 },
  { text: "Verifying official sources…", duration: 1300 },
  { text: "Initializing BritFlow workflow…", duration: 1500 },
];

const modules = [
  { icon: MapPin, label: "City Fit", description: "Mapping cities by rent & lifestyle…", color: "from-violet-500 to-purple-500" },
  { icon: Shield, label: "AuthentiScore", description: "Checking listing risk signals…", color: "from-cyan-500 to-blue-500" },
  { icon: Cloud, label: "Sentinel", description: "Scanning 7-day travel/weather risk…", color: "from-orange-500 to-red-500" },
  { icon: CheckSquare, label: "Copilot", description: "Preparing onboarding checklist…", color: "from-green-500 to-emerald-500" },
];

export default function WorkflowStage({ onComplete }) {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(25);
  const [visibleModules, setVisibleModules] = useState([]);

  useEffect(() => {
    // Stage progression
    const stageTimer = setTimeout(() => {
      if (currentStage < workflowStages.length - 1) {
        setCurrentStage(currentStage + 1);
      }
    }, workflowStages[currentStage].duration);

    // Module appearance
    const moduleTimer = setTimeout(() => {
      if (visibleModules.length < modules.length) {
        setVisibleModules([...visibleModules, modules[visibleModules.length]]);
      }
    }, 600 + visibleModules.length * 500);

    return () => {
      clearTimeout(stageTimer);
      clearTimeout(moduleTimer);
    };
  }, [currentStage, visibleModules]);

  useEffect(() => {
    // Progress animation: 25 → 65 → 90 → 100
    const progressSteps = [25, 65, 90, 100];
    const progressTimer = setTimeout(() => {
      const nextStepIndex = progressSteps.findIndex(step => step > progress);
      if (nextStepIndex !== -1) {
        setProgress(progressSteps[nextStepIndex]);
        if (progressSteps[nextStepIndex] === 100) {
          setTimeout(() => onComplete(), 600);
        }
      }
    }, 1400);

    return () => clearTimeout(progressTimer);
  }, [progress, onComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-8">
      {/* Status text with live region for screen readers */}
      <div className="mb-6 h-6" role="status" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentStage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-gray-400 font-light"
          >
            {workflowStages[currentStage].text}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Compact module cards display */}
      <div className="flex items-center justify-center gap-4 mb-6 flex-wrap max-w-3xl">
        <AnimatePresence>
          {visibleModules.map((module, idx) => (
            <motion.div
              key={module.label}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-br ${module.color} backdrop-blur-sm`}
              style={{
                boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
              }}
            >
              <module.icon className="w-4 h-4 text-white" />
              <span className="text-xs text-white font-medium">{module.label}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Mini progress descriptions */}
      <div className="mb-8 max-w-lg text-center">
        <AnimatePresence mode="wait">
          {visibleModules.length > 0 && (
            <motion.p
              key={visibleModules[visibleModules.length - 1]?.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-xs text-gray-500 font-light"
            >
              {visibleModules[visibleModules.length - 1]?.description}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Compact progress ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative"
      >
        <svg className="w-24 h-24 -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="44"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="3"
          />
          <motion.circle
            cx="48"
            cy="48"
            r="44"
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 44}`}
            animate={{
              strokeDashoffset: 2 * Math.PI * 44 * (1 - progress / 100),
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            key={progress}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-xl font-semibold text-white"
          >
            {progress}%
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
}