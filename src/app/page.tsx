import { PropertyGrid } from "~/components/property-grid";
import Hero from "~/components/hero";
import { ContactSection } from "~/components/contact-section";
import { ReviewsSection } from "~/components/reviews-section";
import { AboutSection } from "~/components/about-section";
import JsonLd from "~/components/json-ld";
import Footer from "~/components/footer";
import { getHeroProps } from "~/server/queries/hero";
import Image from "next/image";
import { PropertySearchWrapper } from "~/components/property-search-wrapper";
import type { Metadata } from "next";
import { getMetadataProps } from "~/server/queries/meta";

export async function generateMetadata(): Promise<Metadata> {
  const metadataProps = await getMetadataProps();
  
  // Extract mainpage metadata if it exists
  const mainpageData = metadataProps?.mainpage;
  
  const metadata: Metadata = {
    title: mainpageData?.title || "Casas y pisos, alquiler y venta",
    description: mainpageData?.description || "¿Buscas casa? Con Inmobiliaria Acropolis es más fácil. Pisos y casas en venta o alquiler.",
    keywords: mainpageData?.keywords || [],
  };

  // Handle alternates if present
  if (mainpageData?.alternates) {
    metadata.alternates = mainpageData.alternates;
  }

  // Handle OpenGraph with proper typing
  if (mainpageData?.openGraph) {
    const ogImages = mainpageData.openGraph.images?.map((img: any) => ({
      url: img.url || '',
      width: img.width,
      height: img.height,
      alt: img.alt,
    })).filter((img: any) => img.url) || [];

    metadata.openGraph = {
      title: mainpageData.openGraph.title,
      description: mainpageData.openGraph.description,
      type: (mainpageData.openGraph.type as any) || 'website',
      locale: mainpageData.openGraph.locale,
      siteName: mainpageData.openGraph.siteName,
      images: ogImages.length > 0 ? ogImages : undefined,
    };
  }

  // Handle Twitter metadata
  if (mainpageData?.twitter) {
    metadata.twitter = {
      card: (mainpageData.twitter.card as any) || 'summary_large_image',
      title: mainpageData.twitter.title,
      description: mainpageData.twitter.description,
      images: mainpageData.twitter.images,
    };
  }

  // Handle robots with proper boolean typing
  if (mainpageData?.robots) {
    const robotsIndex = typeof mainpageData.robots.index === 'number' 
      ? mainpageData.robots.index === 1 
      : mainpageData.robots.index === true;
    
    const robotsFollow = typeof mainpageData.robots.follow === 'number'
      ? mainpageData.robots.follow === 1
      : mainpageData.robots.follow === true;

    metadata.robots = {
      index: robotsIndex,
      follow: robotsFollow,
    };

    if (mainpageData.robots.googleBot) {
      const googleBotIndex = typeof mainpageData.robots.googleBot.index === 'number'
        ? mainpageData.robots.googleBot.index === 1
        : mainpageData.robots.googleBot.index === true;
      
      const googleBotFollow = typeof mainpageData.robots.googleBot.follow === 'number'
        ? mainpageData.robots.googleBot.follow === 1
        : mainpageData.robots.googleBot.follow === true;

      metadata.robots.googleBot = {
        index: googleBotIndex,
        follow: googleBotFollow,
        'max-image-preview': mainpageData.robots.googleBot['max-image-preview'] as any,
        'max-snippet': mainpageData.robots.googleBot['max-snippet'],
      };
    }
  }

  return metadata;
}

export default async function Home() {
  const heroProps = await getHeroProps();
  return (
    <>
      <div className="relative">
        {/* Hero Section with Background */}
        <div className="relative">
          {/* Background Image */}
          <div className="absolute inset-0 h-[calc(100%+4rem)]">
            <Image
              src={
                heroProps?.backgroundImage || "/properties/sleek-city-tower.png"
              }
              alt="Imagen de fondo"
              fill
              className="object-cover brightness-[0.7]"
              priority
            />
          </div>

          {/* Hero Content */}
          <div className="relative z-10">
            <JsonLd />
            <Hero />
          </div>
        </div>

        {/* Search Form Container */}
        <div className="relative z-20 -mt-40 mb-10 px-4">
          <PropertySearchWrapper />
        </div>

        {/* Main Content */}
        <div className="relative z-10 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PropertyGrid />
            <AboutSection />
          </div>

          <ReviewsSection />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ContactSection />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
