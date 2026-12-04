import { BestSellersSection } from "@/components/home/best-sellers-section";
import { CategoryGrid } from "@/components/home/category-grid";
import { CustomerReviews } from "@/components/home/customer-reviews";
import { EditorialCampaign } from "@/components/home/editorial-campaign";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { NewArrivalsSection } from "@/components/home/new-arrivals-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { SocialGallery } from "@/components/home/social-gallery";
import { WhyShopSection } from "@/components/home/why-shop-section";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9] text-[#292426]">
      {/* <AnnouncementBar /> */}
      <Navbar />

      <main className="flex-1">
        <HeroCarousel />
        <CategoryGrid />
        <NewArrivalsSection />
        <EditorialCampaign />
        <BestSellersSection />
        <FeaturedCollections />
        <WhyShopSection />
        <CustomerReviews />
        <SocialGallery />
        <NewsletterSection />
      </main>

      <Footer />
    </div>
  );
}
