/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

// Lazy-loaded components for optimal bundle performance and code-splitting
const Products = lazy(() => import("./components/Products"));
const EnterpriseServices = lazy(() => import("./components/EnterpriseServices"));
const ContactForm = lazy(() => import("./components/ContactForm"));

// High-tech skeletal loading fallback
function SectionSkeleton() {
  return (
    <div className="w-full min-h-[50vh] py-24 border-t border-space-border relative flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-6">
        <div className="h-8 bg-space-border/40 w-1/4 rounded animate-pulse" />
        <div className="h-6 bg-space-border/20 w-3/4 rounded animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="h-64 bg-space-border/20 border border-space-border rounded animate-pulse" />
          <div className="h-64 bg-space-border/20 border border-space-border rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-space-black text-slate-100 selection:bg-neon-cyan selection:text-space-black relative overflow-x-hidden">
      
      {/* Absolute Ambient Background Elements */}
      <div className="fixed inset-0 space-grid pointer-events-none opacity-40 z-0" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full border-x border-space-border/20 pointer-events-none z-0" />
      
      {/* Sophisticated Dark Ambient Background Blur Lights */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-950/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-950/20 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Global Header */}
      <Header />

      {/* Main Sections Wrapper */}
      <main className="relative z-10" id="main-content">
        
        {/* Hero Section (Always loaded immediately for fast LCP/FCP) */}
        <Hero />

        {/* Code-split Suspense Sections */}
        <Suspense fallback={<SectionSkeleton />}>
          <Products />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <EnterpriseServices />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <ContactForm />
        </Suspense>

      </main>

      {/* Global Footer */}
      <Footer />

    </div>
  );
}
