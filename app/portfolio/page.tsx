import { Container } from "@/components/Container";
import { PlateImage } from "@/components/PlateImage";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <div className="bg-background">
      <Container>
        <Reveal>
          <h1 className="font-serif text-[40px] leading-[1.06] tracking-[-0.01em] sm:text-[56px]">
            Portfolio
          </h1>
        </Reveal>

        <div className="mt-10 h-px w-full bg-line" />

        <section className="mt-14">
          <Reveal>
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
              Editorial
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-8">
              <PlateImage
                src="/images/aedda3f6-70ca-448f-9cf7-ca3179fc620d.png"
                alt="Editorial plate"
                className="aspect-[16/11]"
              />
            </Reveal>
            <Reveal className="lg:col-span-4 lg:pt-12">
              <div className="h-px w-full bg-line" />
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5 lg:pt-10">
              <div className="h-px w-full bg-line" />
            </Reveal>
            <Reveal className="lg:col-span-7">
              <PlateImage
                src="/images/00140e65-d946-443a-a89d-07bc7eec8678.png"
                alt="Editorial plate"
              />
            </Reveal>
          </div>
        </section>

        <section className="mt-20">
          <Reveal>
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
              Campaign
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <PlateImage
                src="/images/7572bd7e-ac1e-4726-af39-22fe714c859e.png"
                alt="Campaign plate"
              />
            </Reveal>
            <Reveal className="lg:col-span-5 lg:pt-12">
              <div className="h-px w-full bg-line" />
            </Reveal>
          </div>
        </section>

        <section className="mt-20">
          <Reveal>
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
              Runway
            </h2>
          </Reveal>
          <div className="mt-10">
            <Reveal>
              <PlateImage
                src="/images/77493ea5-c708-4710-98e3-72528cfbc737.jpg"
                alt="Runway"
                className="aspect-[16/10]"
              />
            </Reveal>
          </div>
        </section>

        <section className="mt-20 pb-16 sm:pb-24">
          <Reveal>
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
              Beauty
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <PlateImage
                src="/images/55230bfc-a923-4f83-80af-5d2568234e32.png"
                alt="Beauty"
              />
            </Reveal>
            <Reveal className="lg:col-span-6">
              <PlateImage src="/images/viana vath.png" alt="Beauty" />
            </Reveal>
          </div>
        </section>
      </Container>
    </div>
  );
}
