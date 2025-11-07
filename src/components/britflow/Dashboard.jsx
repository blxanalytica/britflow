import React from "react";
import { motion } from "framer-motion";
import KpiCard from "./KpiCard";
import AreaOverview from "./AreaOverview";
import VerifyAndTasks from "./VerifyAndTasks";
import EducationCluster from "./EducationCluster";
import HousingJobs from "./HousingJobs";
import NewsTable from "./NewsTable";
import HospitalsTable from "./HospitalsTable";
import PersistentComposer from "./PersistentComposer";

const kpiData = [
  { 
    label: "City Fit Score", 
    value: "78", 
    subtitle: "vs last week", 
    trend: 4.62, 
    sparklineData: [0.4, 0.5, 0.45, 0.6, 0.55, 0.7, 0.65, 0.8, 0.75, 0.85] 
  },
  { 
    label: "Crime Rate (per 1k)", 
    value: "12.3", 
    subtitle: "vs last week", 
    trend: -8, 
    sparklineData: [0.8, 0.75, 0.7, 0.65, 0.6, 0.55, 0.5, 0.45, 0.4, 0.35] 
  },
  { 
    label: "Avg Rent (1-bed)", 
    value: "£1,200", 
    subtitle: "vs last week", 
    trend: 2.5, 
    sparklineData: [0.5, 0.52, 0.54, 0.53, 0.56, 0.58, 0.6, 0.62, 0.64, 0.65] 
  },
  { 
    label: "Monthly Avg Income", 
    value: "£3,250", 
    subtitle: "vs last week", 
    trend: 1.2, 
    sparklineData: [0.6, 0.61, 0.63, 0.62, 0.64, 0.65, 0.66, 0.67, 0.68, 0.69] 
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export default function Dashboard() {
  const handleComposerSubmit = (message) => {
    console.log("Composer message:", message);
    // Handle message submission
  };

  return (
    <section className="relative min-h-screen">
      {/* Scrollable content */}
      <div className="px-6 py-8 pb-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[1600px] mx-auto space-y-6"
        >
          {/* Header with mini orb status */}
          <motion.div variants={itemVariants} className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-semibold text-white">BritFlow Pro Dashboard</h1>
              <p className="text-sm text-white/60 mt-1">Real-time relocation intelligence</p>
            </div>
            
            {/* Mini orb status */}
            <div 
              className="flex items-center gap-3 px-4 py-2 rounded-lg border border-white/12"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(24px)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              <div className="relative w-2 h-2">
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 rounded-full bg-green-500"
                />
                <div className="relative w-2 h-2 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-white/60">Data refreshed 2 min ago</span>
            </div>
          </motion.div>

          {/* KPI Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {kpiData.map((kpi, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <KpiCard {...kpi} />
              </motion.div>
            ))}
          </div>

          {/* Row 2: Area Overview + Verification & Tasks */}
          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <AreaOverview />
            </motion.div>
            <motion.div variants={itemVariants}>
              <VerifyAndTasks />
            </motion.div>
          </div>

          {/* Row 3: Education + Housing/Jobs */}
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <EducationCluster />
            </motion.div>
            <motion.div variants={itemVariants}>
              <HousingJobs />
            </motion.div>
          </div>

          {/* Row 4: Tables */}
          <motion.div variants={itemVariants}>
            <NewsTable />
          </motion.div>

          <motion.div variants={itemVariants}>
            <HospitalsTable />
          </motion.div>
        </motion.div>
      </div>

      {/* Persistent Composer */}
      <PersistentComposer onSubmit={handleComposerSubmit} isProcessing={false} />
    </section>
  );
}