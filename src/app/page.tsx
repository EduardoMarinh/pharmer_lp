import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Quality } from "@/components/Quality";
import { Partners } from "@/components/Partners";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CustomCursor } from "@/components/CustomCursor";
import { MotionRoot } from "@/components/MotionRoot";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Nav />
      <MotionRoot>
        <main>
          <Hero />
          <About />
          <Services />
          <Quality />
          <Partners />
          <Contact />
        </main>
      </MotionRoot>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
