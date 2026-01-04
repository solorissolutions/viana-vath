import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Press",
};

const items = [
  "Vogue",
  "Vogue Italia",
  "Vogue Arabia",
  "Numéro",
  "i-D",
  "Dazed",
  "W Magazine",
  "Harper’s Bazaar",
  "Elle",
  "Interview",
  "The New York Times Style",
  "Self Service",
];

export default function PressPage() {
  return (
    <div className="bg-background">
      <Container>
        <Reveal>
          <h1 className="font-serif text-[40px] leading-[1.06] tracking-[-0.01em] sm:text-[56px]">
            Selected Work & Features
          </h1>
        </Reveal>
        <div className="mt-10 h-px w-full bg-line" />

        <div className="mt-12 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((name) => (
              <Reveal key={name}>
                <div className="border-b border-line pb-5">
                  <div className="text-[12px] uppercase tracking-[0.22em] text-foreground/75">
                    {name}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
