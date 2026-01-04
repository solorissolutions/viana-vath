import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { PlateVideo } from "@/components/PlateVideo";
import { PlateImage } from "@/components/PlateImage";

export const metadata = {
  title: "Motion",
};

export default function MotionPage() {
  return (
    <div className="bg-background">
      <Container>
        <Reveal>
          <h1 className="font-serif text-[40px] leading-[1.06] tracking-[-0.01em] sm:text-[56px]">
            Motion
          </h1>
        </Reveal>
        <p className="mt-4 text-[12px] uppercase tracking-[0.28em] text-foreground/75">
          Studies in movement and light.
        </p>
        <div className="mt-10 h-px w-full bg-line" />

        <div className="mt-12 grid grid-cols-1 gap-12 pb-16 sm:pb-24 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <PlateVideo
              src="/images/grok-video-b1d822a6-601a-4f8e-8f74-99a841ffefa1.mp4"
              poster="/images/00140e65-d946-443a-a89d-07bc7eec8678.png"
            />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pt-10">
            <PlateImage
              src="/images/aedda3f6-70ca-448f-9cf7-ca3179fc620d.png"
              alt=""
              className="aspect-[4/5]"
            />
          </Reveal>
        </div>

        <div className="pb-16 sm:pb-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <PlateVideo
                src="/images/grok-video-b1d822a6-601a-4f8e-8f74-99a841ffefa1 (1).mp4"
                poster="/images/7572bd7e-ac1e-4726-af39-22fe714c859e.png"
              />
            </Reveal>
            <Reveal className="lg:col-span-6">
              <PlateVideo
                src="/images/grok-video-b1d822a6-601a-4f8e-8f74-99a841ffefa1 (2).mp4"
                poster="/images/6e54f787-2ba6-4000-b1d2-37593ab92308.png"
              />
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}
