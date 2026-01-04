import { Container } from "@/components/Container";
import { PlateImage } from "@/components/PlateImage";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <Container>
        <div className="grid grid-cols-1 gap-12 pb-16 sm:pb-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <PlateImage
                src="/images/530ce9e0-915d-4aec-9c62-80fd871b6047.png"
                alt="Portrait"
                priority
              />
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-10">
            <Reveal>
              <h1 className="font-serif text-[40px] leading-[1.06] tracking-[-0.01em] sm:text-[56px]">
                About
              </h1>
            </Reveal>
            <div className="mt-10 h-px w-full bg-line" />
            <Reveal>
              <div className="mt-10 max-w-[62ch] text-[15px] leading-8 text-foreground/72">
                <p>
                  Viana Vath is a fashion model whose work exists at the
                  intersection of editorial precision and quiet strength.
                </p>
                <p className="mt-6">
                  Her presence is defined by restraint, composure, and an
                  instinctive understanding of form.
                </p>
                <p className="mt-6">
                  She works with photographers, designers, and creative directors
                  who value clarity, narrative, and timeless expression.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}
