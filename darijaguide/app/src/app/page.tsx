import Navbar from "./sections/navbar";
import HeroSection from "./sections/hero-section";
import KidayrLabasHowSection from "./sections/kidayr-labas-how-section";
import FeatureGridSection from "./sections/feature-grid-section";
import Footer from "./sections/footer";
import Icon from "./svgs/svg-icon";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="block overflow-x-clip text-[1.0625rem] [font-weight:450] leading-7">
        <HeroSection />
        <KidayrLabasHowSection />
        <FeatureGridSection />
      </main>
      <Footer />
      <a className="flex fixed right-6 bottom-6 z-50 rounded-full justify-center items-center text-surface-2 bg-clr-11 shadow-[var(--clr-6)_0px_0px_0px_0px,var(--clr-6)_0px_0px_0px_0px,var(--clr-6)_0px_0px_0px_0px,var(--clr-6)_0px_0px_0px_0px,var(--clr-12)_0px_6px_20px_0px] cursor-pointer w-14 h-14 max-md:right-5 max-md:bottom-5" data-component="link" aria-label="Message Salma on WhatsApp" href="https://wa.me/212707064038?text=Hi%20Salma%2C%20I%20have%20a%20question%20about%20Darija%20lessons." rel="noopener" target="_blank" title="Message Salma on WhatsApp">
        <Icon />
      </a>
    </>
  );
}
