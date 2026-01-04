import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

export default function NotFound() {
  return (
    <div className="bg-background">
      <Container>
        <div className="pb-16 sm:pb-24">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.22em] text-foreground/70">
              Not found
            </p>
          </Reveal>
          <Reveal>
            <h1 className="mt-6 font-serif text-[40px] leading-[1.06] tracking-[-0.01em] sm:text-[56px]">
              A quiet absence.
            </h1>
          </Reveal>
          <div className="mt-10 h-px w-full bg-line" />
          <Reveal>
            <div className="mt-10">
              <Link
                href="/"
                className="text-[11px] uppercase tracking-[0.24em] text-foreground/80 transition-opacity hover:opacity-70"
              >
                Return home
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
