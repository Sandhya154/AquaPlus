import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatYouCanReport from './components/WhatYouCanReport';
import HowItWorks from './components/HowItWorks';
import Dashboard from './components/Dashboard';
import LocalityMap from './components/LocalityMap';
import ReportSimulator from './components/ReportSimulator';
import CommunityFeed from './components/CommunityFeed';
import About from './components/About';
import Footer from './components/Footer';
import { Report } from './types';
import { initialReports } from './mockData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [selectedReportIdOnMap, setSelectedReportIdOnMap] = useState<string | null>(null);

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Upvote/Like incrementer
  const handleUpvote = (id: string) => {
    setReports((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const hasUpvoted = !r.hasUpvoted;
          return {
            ...r,
            hasUpvoted,
            upvotes: hasUpvoted ? r.upvotes + 1 : r.upvotes - 1,
          };
        }
        return r;
      })
    );
  };

  // Phase 3: Community verification consensus
  // Clicking "Verify/Confirm This Issue" increments vouches, upvotes, and elevates priority dynamically
  const handleVerify = (id: string) => {
    setReports((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          if (r.hasVerified) return r; // prevent double verify in same session
          const nextVerifications = r.verifications + 1;
          const nextUpvotes = r.upvotes + 1;

          // Automatically scale up severity if verifications increase!
          let nextSeverity = r.severity;
          let nextUrgencyReason = r.urgencyReason;
          if (nextVerifications >= 15) {
            nextSeverity = 'Critical';
            nextUrgencyReason = 'CRITICAL SEVERITY ESCALATION: Upgraded via substantial community consensus (>15 reports). Main line pressure surges observed near high-traffic walkways. Immediate municipality dispatch scheduled.';
          } else if (nextVerifications >= 10) {
            nextSeverity = 'High';
            nextUrgencyReason = 'HIGH SEVERITY ESCALATION: Upgraded via neighborhood consensus (>10 reports). Active moisture spreading near secondary electricity grids reported.';
          } else if (nextVerifications >= 5) {
            nextSeverity = 'Medium';
            nextUrgencyReason = 'MEDIUM SEVERITY ESCALATION: Upgraded via local resident consensus (>5 reports). Defect requires proactive engineer work-order fitting.';
          }

          return {
            ...r,
            verifications: nextVerifications,
            upvotes: nextUpvotes,
            hasVerified: true,
            severity: nextSeverity,
            urgencyReason: nextUrgencyReason
          };
        }
        return r;
      })
    );
  };

  // Phase 5: Advance Resolution Timeline (Reported -> Verified -> Assigned -> In Progress -> Resolved)
  const handleAdvanceTimeline = (id: string) => {
    setReports((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextStep = ((r.timelineStep + 1) % 5) as 0 | 1 | 2 | 3 | 4;
          
          // Map step to Status tag
          const statusMap: Record<number, 'Reported' | 'AI Detected' | 'Verified' | 'Resolved'> = {
            0: 'AI Detected',
            1: 'Verified',
            2: 'Verified',
            3: 'Verified',
            4: 'Resolved'
          };

          return {
            ...r,
            timelineStep: nextStep,
            status: statusMap[nextStep]
          };
        }
        return r;
      })
    );
  };

  // Append new AI-detected report from simulator to the feed
  const handleAddReport = (newReport: Omit<Report, 'id' | 'date' | 'upvotes' | 'hasUpvoted'>) => {
    const createdReport: Report = {
      ...newReport,
      id: `rep-${Date.now()}`,
      date: 'Just now',
      upvotes: 1,
      hasUpvoted: true,
    };
    setReports((prev) => [createdReport, ...prev]);

    // Smoothly scroll to the community section so the user can see their added item in the feed!
    setTimeout(() => {
      handleNavigate('community');
    }, 450);
  };

  // Selection handler from "What you can report"
  const handleSelectCategoryFromCard = () => {
    handleNavigate('report');
  };

  // Cross-component locator: inspect on-map pin clicks
  const handleSelectReportOnMap = (id: string) => {
    setSelectedReportIdOnMap(id);
    handleNavigate('community');
  };

  // Intersection Observer to update active navigation item while scrolling
  useEffect(() => {
    const sections = ['home', 'dashboard', 'map-section', 'report', 'community', 'about'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-sky-100 selection:text-sky-950" id="aquaplus-app-wrapper">
      {/* Navigation Bar */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content-flow">
        {/* Hero Section */}
        <Hero 
          onReportClick={() => handleNavigate('report')} 
          onViewIssuesClick={() => handleNavigate('community')} 
        />

        {/* What You Can Report Section */}
        <WhatYouCanReport onSelectCategory={handleSelectCategoryFromCard} />

        {/* How It Works Section */}
        <HowItWorks />

        {/* Phase 6: Live Bento Dashboard */}
        <Dashboard reports={reports} />

        {/* Phase 7: Interactive Locality Map */}
        <LocalityMap reports={reports} onSelectReportOnMap={handleSelectReportOnMap} />

        {/* Interactive AI Simulation Sandbox (Phase 1, Phase 2, Phase 4, Phase 5) */}
        <ReportSimulator onAddReport={handleAddReport} />

        {/* Live Community Verification Feed (Phase 3, Phase 4, Phase 5) */}
        <CommunityFeed 
          reports={reports} 
          onUpvote={handleUpvote} 
          onVerify={handleVerify}
          onAdvanceTimeline={handleAdvanceTimeline}
          selectedReportIdOnMap={selectedReportIdOnMap}
          setSelectedReportIdOnMap={setSelectedReportIdOnMap}
        />

        {/* Mission / About Section */}
        <About />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
