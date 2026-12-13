import { lazy, Suspense } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import ScrollProgress from './components/ui/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import TechStack from './components/sections/TechStack';
import Footer from './components/layout/Footer';

const Projects = lazy(() => import('./components/sections/Projects'));
const FigmaDesigns = lazy(() => import('./components/sections/FigmaDesigns'));
const Certificates = lazy(() => import('./components/sections/Certificates'));
const Hackathons = lazy(() => import('./components/sections/Hackathons'));
const Achievements = lazy(() => import('./components/sections/Achievements'));
const Contact = lazy(() => import('./components/sections/Contact'));

import './styles/themes.css';
import './styles/animations.css';
import './styles/responsive.css';

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <Helmet>
          <title>Raushan Kumar — Full Stack Developer | TypeScript, React, Node.js, PostgreSQL</title>
          <meta name="description" content="Raushan Kumar is a Full Stack Developer from Ahmedabad, India specializing in TypeScript, React, Node.js, PostgreSQL, Redis, and MongoDB. Explore live production apps and hackathon wins." />
          <meta name="keywords" content="Raushan Kumar, Full Stack Developer, TypeScript Developer, React Developer, Node.js Developer, PostgreSQL, Redis, MERN Stack, Frontend Engineer, Ahmedabad Developer, India, Portfolio" />
          <meta name="author" content="Raushan Kumar" />
          <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

          {/* Open Graph */}
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Raushan Kumar — Full Stack Developer | TypeScript, React, Node.js & PostgreSQL" />
          <meta property="og:description" content="Full Stack Developer from Ahmedabad, India. Building production-grade web apps with TypeScript, React, Node.js, PostgreSQL, Redis, and MongoDB." />
          <meta property="og:url" content="https://raushankumar-dev.vercel.app" />
          <meta property="og:image" content="https://raushankumar-dev.vercel.app/og-image.png" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:site_name" content="Raushan Kumar Portfolio" />
          <meta property="og:locale" content="en_IN" />

          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Raushan Kumar — Full Stack Developer | TypeScript, React, Node.js & PostgreSQL" />
          <meta name="twitter:description" content="Full Stack Developer from Ahmedabad, India. Building production-grade web apps with TypeScript, React, Node.js, PostgreSQL, Redis, and MongoDB." />
          <meta name="twitter:image" content="https://raushankumar-dev.vercel.app/og-image.png" />
          <meta name="twitter:creator" content="@RaushanKum68222" />

          {/* Canonical */}
          <link rel="canonical" href="https://raushankumar-dev.vercel.app" />
        </Helmet>

        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <About />
          <Suspense fallback={null}>
            <Projects />
            <TechStack />
            <FigmaDesigns />
            <Certificates />
            <Hackathons />
            <Achievements />
            <Contact />
          </Suspense>
        </main>

        <Footer />
      </ThemeProvider>
    </HelmetProvider>
  );
}
