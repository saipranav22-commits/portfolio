'use client';
import React from 'react';
import { useTheme } from '@/lib/theme';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';

import { Hero } from '@/components/sections/Hero';
import { EngineeringIdentity } from '@/components/sections/EngineeringIdentity';
import { EngineeringDashboard } from '@/components/sections/EngineeringDashboard';
import { EngineeringPhilosophy } from '@/components/sections/EngineeringPhilosophy';
import { EngineeringTimeline } from '@/components/sections/EngineeringTimeline';
import { EngineeringDecisions } from '@/components/sections/EngineeringDecisions';
import { ProjectCaseStudies } from '@/components/sections/ProjectCaseStudies';
import { CurrentMission } from '@/components/sections/CurrentMission';
import { FeaturedProjectPreview } from '@/components/sections/FeaturedProjectPreview';
import { TechnicalExpertisePreview } from '@/components/sections/TechnicalExpertisePreview';
import { LatestActivity } from '@/components/sections/LatestActivity';
import { Resume } from '@/components/sections/Resume';
import { Footer } from '@/components/sections/Footer';
import { InterviewPortal } from '@/components/sections/InterviewPortal';

export default function Home() {
  const { recruiterMode, interviewMode } = useTheme();
  const [loading, setLoading] = React.useState(true);
  const [loadingMessage, setLoadingMessage] = React.useState("Initializing Portfolio...");
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (recruiterMode) {
      setLoading(false);
      return;
    }
    const messages = [
      "Initializing Portfolio...",
      "Loading Projects...",
      "Building Architecture...",
      "Preparing Case Studies...",
      "Loading Engineering Dashboard...",
      "Connecting GitHub...",
      "Finalizing Experience..."
    ];
    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex < messages.length) {
        setLoadingMessage(messages[currentIndex]);
        setProgress((currentIndex / messages.length) * 100);
      } else {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
        }, 150);
      }
    }, 350);
    return () => clearInterval(interval);
  }, [recruiterMode]);

  return (
    <MotionConfig transition={recruiterMode ? { duration: 0 } : undefined}>
      <AnimatePresence mode="wait">
        {loading && !recruiterMode ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeInOut' } }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'radial-gradient(circle at center, #18181b 0%, #09090b 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 99999,
            }}
          >
            {/* Center Logo with soft glow */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              style={{
                textAlign: 'center',
                position: 'relative',
                marginBottom: '24px'
              }}
            >
              <div style={{
                position: 'absolute',
                inset: -20,
                background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 60%)',
                filter: 'blur(20px)',
                zIndex: -1
              }} />
              <h1 style={{
                fontSize: '28px',
                fontWeight: 900,
                letterSpacing: '-0.04em',
                color: '#fff',
                margin: 0,
                fontFamily: 'var(--font-mono)'
              }}>
                Sai Pranav
              </h1>
            </motion.div>

            {/* Thin Progress bar */}
            <div style={{
              width: '200px',
              height: '2px',
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '99px',
              overflow: 'hidden',
              marginBottom: '20px',
              position: 'relative'
            }}>
              <motion.div 
                style={{
                  height: '100%',
                  background: '#8b5cf6',
                  width: `${progress}%`,
                  boxShadow: '0 0 8px #8b5cf6'
                }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Rotating Engineering message */}
            <motion.div
              key={loadingMessage}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              style={{
                fontSize: '11px',
                color: 'var(--text-dim)',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                height: '15px'
              }}
            >
              {loadingMessage}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        initial={!recruiterMode ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {interviewMode ? (
          <>
            <InterviewPortal />
            <Footer />
          </>
        ) : (
          <>
            <Hero />
            <EngineeringDashboard />
            
            {!recruiterMode && (
              <>
                <EngineeringPhilosophy />
                <EngineeringTimeline />
                <EngineeringDecisions />
              </>
            )}

            <ProjectCaseStudies />

            {!recruiterMode && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                >
                  <EngineeringIdentity />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                >
                  <CurrentMission />
                </motion.div>
              </>
            )}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <FeaturedProjectPreview />
            </motion.div>
            <TechnicalExpertisePreview />

            {!recruiterMode && (
              <LatestActivity />
            )}

            <Resume />
            <Footer />
          </>
        )}
      </motion.div>
    </MotionConfig>
  );
}
