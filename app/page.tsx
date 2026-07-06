import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { FeaturedArticles } from "@/components/sections/featured-articles";
import { QuickResources } from "@/components/sections/quick-resources";
import { FeaturedBanner } from "@/components/sections/featured-banner";
import { QuickActions } from "@/components/sections/quick-actions";
import { ExploreTopics } from "@/components/sections/explore-topics";
import { FeaturedVideo } from "@/components/sections/featured-video";
import { LatestNews } from "@/components/sections/latest-news";
import { Publications } from "@/components/sections/publications";
import { FaqSection } from "@/components/sections/faq-section";
import { Newsletter } from "@/components/sections/newsletter";
import { AboutSection } from "@/components/sections/about-section";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedArticles />
      <QuickResources />
      <FeaturedBanner />
      <QuickActions />
      <ExploreTopics />
      <FeaturedVideo />
      <LatestNews />
      <Publications />
      <FaqSection />
      <Newsletter />
      <AboutSection />
    </main>
  );
}
