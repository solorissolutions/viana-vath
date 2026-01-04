import { Container } from "@/components/Container";
import { PlateImage } from "@/components/PlateImage";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <div className="bg-background">
      <section className="relative">
        <Container className="grid min-h-[calc(100svh-7rem)] grid-cols-1 gap-8 pb-16 pt-8 sm:min-h-[calc(100svh-8rem)] sm:pb-24 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7 lg:-ml-16 xl:-ml-24">
            <div className="relative -mx-6 sm:-mx-10 lg:mx-0">
              <PlateImage
                src="/images/viana vath hero.png"
                alt=""
                priority
                className="aspect-[4/5]"
              />

              <div className="absolute inset-x-0 bottom-0 px-6 pb-6 sm:px-10 lg:hidden">
                <div className="inline-block bg-background/70 px-4 py-3 backdrop-blur-[2px]">
                  <h1 className="font-serif text-[44px] leading-[1.02] tracking-[-0.02em] text-foreground">
                    VIANA VATH
                  </h1>
                  <p className="mt-6 text-[10px] uppercase tracking-[0.34em] text-foreground/55">
                    Presence, refined.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
          <div className="flex items-end lg:col-span-5">
            <div className="w-full">
              <Reveal className="hidden lg:block">
                <h1 className="font-serif text-[56px] leading-[1.02] tracking-[-0.02em] text-foreground sm:text-[72px]">
                  VIANA VATH
                </h1>
              </Reveal>
              <Reveal className="hidden lg:block">
                <p className="mt-7 text-[10px] uppercase tracking-[0.34em] text-foreground/55">
                  Presence, refined.
                </p>
              </Reveal>
              <div className="mt-10 h-px w-full bg-line" />
              <Reveal>
                <p className="mt-6 max-w-[36ch] text-[14px] leading-7 text-foreground/70">
                  Work selected for clarity, not quantity.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-8">
              <PlateImage
                src="/images/00140e65-d946-443a-a89d-07bc7eec8678.png"
                alt=""
                className="aspect-[16/11]"
              />
            </Reveal>
            <div className="lg:col-span-4 lg:pt-8">
              <Reveal>
                <p className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
                  Editorial
                </p>
              </Reveal>
              <div className="mt-6 h-px w-full bg-line" />
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 lg:pt-10">
              <Reveal>
                <p className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
                  Campaign
                </p>
              </Reveal>
              <div className="mt-6 h-px w-full bg-line" />
            </div>
            <Reveal className="lg:col-span-7">
              <PlateImage src="/images/6e54f787-2ba6-4000-b1d2-37593ab92308.png" alt="" />
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
