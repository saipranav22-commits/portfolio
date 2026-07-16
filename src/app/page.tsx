'use client';
import { useTheme } from '@/lib/theme';
import { MotionConfig } from 'framer-motion';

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
import { ResumeCTA } from '@/components/sections/ResumeCTA';
import { Footer } from '@/components/sections/Footer';
import { InterviewPortal } from '@/components/sections/InterviewPortal';

export default function Home() {
  const { recruiterMode, interviewMode } = useTheme();

  return (
    <MotionConfig transition={recruiterMode ? { duration: 0 } : undefined}>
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
              <EngineeringIdentity />
              <CurrentMission />
            </>
          )}

          <FeaturedProjectPreview />
          <TechnicalExpertisePreview />

          {!recruiterMode && (
            <LatestActivity />
          )}

          <ResumeCTA />
          <Footer />
        </>
      )}
    </MotionConfig>
  );
}
