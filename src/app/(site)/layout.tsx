import FairyDust from "@/components/FairyDust";
import Footer from "@/components/Footer";
import Holo from "@/components/Holo";
import Motion from "@/components/Motion";
import SiteNav from "@/components/SiteNav";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Motion />
      <SiteNav />
      {children}
      <Footer />
      <FairyDust />
      <Holo />
    </>
  );
}
