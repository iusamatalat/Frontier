// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Shared Layout Components
// Floating Topbar and Application Shell
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useEffect, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-visible');
          observer.unobserve(entry.target); // Reveal only once
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

    const mutationObserver = new MutationObserver(() => {
      const elements = document.querySelectorAll('.card:not(.scroll-observed), .section:not(.scroll-observed)');
      elements.forEach(el => {
        el.classList.add('scroll-hidden', 'scroll-observed');
        observer.observe(el);
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const elements = document.querySelectorAll('.card, .section');
    elements.forEach(el => {
      el.classList.add('scroll-hidden', 'scroll-observed');
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
import bgVideo from './assets/video.mp4';
import logoUrl from './assets/logo.svg';
import iconUrl from './assets/icon.webp';

interface LayoutProps {
  children: ReactNode;
  variant: 'patient' | 'doctor';
  userName: string;
  userInitials: string;
  pageTitle: string;
  breadcrumbs?: string[];
}

const PATIENT_NAV = [
  { id: 'connect', label: 'Connect & Submit', path: '/patient/connect' },
  { id: 'review', label: 'Doctor Review', path: '/patient/review' },
  { id: 'switch-doctor', label: 'Switch to Clinician', path: '/doctor/dashboard' },
];

const DOCTOR_NAV = [
  { id: 'dashboard', label: 'Clinical Dashboard', path: '/doctor/dashboard' },
  { id: 'switch-patient', label: 'Switch to Patient', path: '/patient/connect' },
];

export function AppLayout({ children, variant, userName }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = variant === 'patient' ? PATIENT_NAV : DOCTOR_NAV;
  const role = variant === 'patient' ? 'Patient' : 'Clinician';

  useScrollReveal();

  const handleNav = (path: string) => {
    if (path) navigate(path);
  };

  return (
    <div className="app-layout">
      {/* Global Background Video */}
      <video className="video-background" autoPlay loop muted playsInline>
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Floating Top Navigation */}
      <header className="floating-navbar">
        <div className="floating-navbar-left">
          <img src={logoUrl} alt="Frontier Telemed Logo" className="floating-navbar-logo" />
        </div>

        <nav className="floating-navbar-center">
          {navItems.map(item => {
            const isActive = item.path === location.pathname ||
              (item.id === 'overview' && location.pathname === '/patient/connect') ||
              (item.id === 'dashboard' && location.pathname === '/doctor/dashboard');

            return (
              <button
                key={item.id}
                className={`floating-nav-pill ${isActive ? 'active' : ''}`}
                onClick={() => handleNav(item.path)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="floating-navbar-right">
          <div className="floating-navbar-profile">
            <div className="floating-navbar-profile-info">
              <span className="floating-navbar-user-name">{userName}</span>
              <span className="floating-navbar-user-role">{role}</span>
            </div>
            <img src={iconUrl} alt="User Profile" className="floating-navbar-avatar" />
          </div>
        </div>
      </header>

      {/* Main Area */}
      <main className="app-main">
        {/* Content */}
        <div className="app-content">
          {children}
        </div>
      </main>
    </div>
  );
}
