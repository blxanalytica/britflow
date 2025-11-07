import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function AiOrb() {
  const orbRef = useRef(null);
  const videoRef = useRef(null);
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (orbRef.current) {
        const rect = orbRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.015;
        const deltaY = (e.clientY - centerY) * 0.015;
        setMousePos({ x: deltaX, y: deltaY });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative flex items-center justify-center" ref={orbRef}>
      {/* Ambient glow background - larger and more diffused */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-[380px] h-[380px] rounded-full blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.5), rgba(6,182,212,0.3), transparent 70%)"
          }}
        />
      </div>

      {/* Main orb container with video */}
      <motion.div
        animate={{
          scale: [1, 1.04, 1],
          x: mousePos.x,
          y: mousePos.y,
        }}
        transition={{
          scale: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
          x: { duration: 0.3 },
          y: { duration: 0.3 },
        }}
        className="relative w-[240px] h-[252px] flex items-center justify-center"
      >
        {/* Outer glow ring */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-full blur-2xl"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.6), rgba(6,182,212,0.4))",
          }}
        />

        {/* Video orb - using screen blend mode like the CodePen */}
        <div 
          className="relative w-[210px] h-[210px] rounded-full overflow-hidden"
          style={{
            mixBlendMode: "screen",
            filter: "drop-shadow(0 0 40px rgba(139,92,246,0.6)) drop-shadow(0 0 80px rgba(6,182,212,0.4))",
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-full"
            src="https://www.apple.com/105/media/us/siri/2018/ee7c4c16_aae5_4678_9cdd_7ca813baf929/films/siri_orb_large.mp4"
          />
        </div>

        {/* Layered gradient overlays for depth */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-[10%] rounded-full pointer-events-none"
          style={{
            background: "conic-gradient(from 0deg, rgba(139,92,246,0.3), rgba(6,182,212,0.3), rgba(139,92,246,0.3))",
            opacity: 0.4,
          }}
        />

        {/* Inner shimmer pulse */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="absolute inset-[25%] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.8), transparent 60%)",
          }}
        />

        {/* Animated light rays */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
            className="absolute w-1 h-20 rounded-full"
            style={{
              background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.6), transparent)",
              transform: `rotate(${i * 45}deg)`,
              transformOrigin: "center",
            }}
          />
        ))}

        {/* Glass refraction effect */}
        <div 
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.25), transparent 50%)",
          }}
        />
      </motion.div>

      {/* Outer particle ring */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeOut",
          }}
          className="absolute w-2 h-2 rounded-full bg-cyan-400"
          style={{
            left: `${50 + 40 * Math.cos((i * 30 * Math.PI) / 180)}%`,
            top: `${50 + 40 * Math.sin((i * 30 * Math.PI) / 180)}%`,
          }}
        />
      ))}
    </div>
  );
}