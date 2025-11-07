
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/britflow/Sidebar";
import TopBar from "../components/britflow/TopBar";
import AiOrb from "../components/britflow/AiOrb";
import ChatComposer from "../components/britflow/ChatComposer";
import WorkflowStage from "../components/britflow/WorkflowStage";
import Dashboard from "../components/britflow/Dashboard";

export default function HomePage() {
  const [viewState, setViewState] = useState("home"); // 'home', 'workflow', 'dashboard'

  const handleSubmit = (message) => {
    console.log("User message:", message);
    setViewState("workflow");
  };

  const handleWorkflowComplete = () => {
    setViewState("dashboard");
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar - always visible */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Ambient overlay */}
        <motion.div
          animate={{
            opacity: viewState === "workflow" ? 0.8 : 0.6,
          }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: "linear-gradient(115deg, rgba(6,182,212,0.06), rgba(139,92,246,0.06))",
          }}
        />

        {/* Top bar - show in workflow and dashboard */}
        <AnimatePresence>
          {(viewState === "workflow" || viewState === "dashboard") && (
            <motion.div
              initial={{ y: -64, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -64, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="relative z-50"
            >
              <TopBar showMiniOrb={viewState === "dashboard"} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main panel - dynamic content */}
        <div className="relative z-10 flex-1 flex flex-col overflow-y-auto">
          <AnimatePresence mode="wait">
            {/* Home View */}
            {viewState === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col items-center justify-center px-8 py-12"
              >
                {/* AI Orb */}
                <AiOrb />

                {/* Heading */}
                <div className="text-center mt-12 mb-8 max-w-3xl">
                  <h1 className="text-3xl md:text-4xl font-semibold text-white mb-3">
                    Good Evening.
                    <br />
                    Where are you moving, and what do you need?
                  </h1>
                  <p className="text-gray-400 text-sm leading-relaxed mb-2">
                    Policy-aware answers with citations from GOV.UK, ONS, NHS, local councils, Police.uk, Met
                    Office.
                  </p>
                  <p className="text-gray-500 text-xs">
                    Cited, policy-aware answers. Data handling follows your session settings; saving is opt-in.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Workflow View */}
            {viewState === "workflow" && (
              <motion.div
                key="workflow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="flex-1 flex flex-col"
              >
                {/* Enhanced AI Orb during processing */}
                <div className="flex-1 flex items-center justify-center px-8">
                  <div className="w-full max-w-4xl">
                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex justify-center mb-8"
                    >
                      <AiOrb />
                    </motion.div>

                    {/* Workflow Stage Animation */}
                    <WorkflowStage onComplete={handleWorkflowComplete} />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Dashboard View */}
            {viewState === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-1"
              >
                <Dashboard />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chat composer - only on home view */}
          {viewState === "home" && (
            <div className="sticky bottom-0 pb-6 pt-4 z-40 bg-gradient-to-t from-[#08080A] via-[#08080A]/95 to-transparent">
              <ChatComposer
                onSubmit={handleSubmit}
                isProcessing={false}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
