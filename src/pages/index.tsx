/*
 * Copyright (c) 2026 Antonio Johnathan
 *
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 */

import { FeatureGrid } from "../components/FeatureGrid.js";
import { HeroSection } from "../components/HeroSection.js";
import { SiteHeader } from "../components/SiteHeader.js";
import { SiteI18nProvider } from "../i18n.js";

export default function HomePage() {
  return SiteI18nProvider({
    children: (
      <main className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)] transition-colors">
        <SiteHeader />
        <HeroSection />
        <FeatureGrid />
      </main>
    )
  });
}
