import { Button } from "~/components/ui/button";
import Link from "next/link";
import { getHeroProps } from "../server/queries/hero";

export default async function Hero() {
  const heroProps = await getHeroProps();

  // Fallbacks in case data is missing
  const title =
    heroProps?.title || "Encuentra Tu Propiedad Soñada Con Acropolis";
  const subtitle =
    heroProps?.subtitle ||
    "Descubre propiedades excepcionales en ubicaciones privilegiadas. Permítenos guiarte en tu viaje inmobiliario.";
  const findPropertyButton =
    heroProps?.findPropertyButton || "Explorar Propiedades";
  const contactButton = heroProps?.contactButton || "Contáctanos";

  return (
    <section className="relative mb-8 sm:mb-12 md:mb-[60px] lg:mb-[70px]">
      <div className="container pb-20 pt-8 sm:pb-32 sm:pt-12 md:pb-40 md:pt-20 lg:pb-48 lg:pt-24">
        <div className="max-w-3xl space-y-4 px-4 sm:ml-8 sm:space-y-5 md:ml-12 lg:mx-auto lg:px-4">
          <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
            {subtitle}
          </p>
          <div className="flex max-w-md flex-col gap-3 pt-2 sm:flex-row sm:gap-4 sm:pt-4">
            <Button
              size="lg"
              className="w-full min-w-0 bg-white text-black hover:bg-white/90 sm:w-auto"
              asChild
            >
              <Link href="#properties">{findPropertyButton}</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full min-w-0 border-gray-500 bg-gray-600 text-white hover:bg-gray-700 hover:text-white sm:w-auto"
              asChild
            >
              <Link href="#contact">{contactButton}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
