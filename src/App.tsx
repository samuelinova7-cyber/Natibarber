/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, type ReactNode } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { PlaceDataProvider } from './context/PlaceDataContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowcaseStrip } from './components/ShowcaseStrip';
import { PlansSection } from './components/PlansSection';
import { ServicesSection } from './components/ServicesSection';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { AboutGallerySection } from './components/AboutGallerySection';
import { FaqSection } from './components/FaqSection';
import { LocationFooterSection } from './components/LocationFooterSection';
import { DiscountPopup } from './components/DiscountPopup';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function MapsShell({ children }: { children: ReactNode }) {
  if (!GOOGLE_MAPS_API_KEY) {
    return <>{children}</>;
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      libraries={['marker', 'places']}
      language="pt-BR"
      region="BR"
    >
      <PlaceDataProvider>{children}</PlaceDataProvider>
    </APIProvider>
  );
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  return (
    <MapsShell>
      <div className="min-h-screen bg-[#06080C] text-[#F3F4F6]">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar quotaBannerVisible={quotaExceeded} />
        <main>
          <HeroSection />
          <ShowcaseStrip />
          <PlansSection />
          <ServicesSection />
          <GoogleReviewsSection />
          <AboutGallerySection />
          <FaqSection />
          <LocationFooterSection />
        </main>
        <DiscountPopup />
      </div>
    </MapsShell>
  );
}
