import Image from "next/image";
import { ImageFrameReveal, Reveal } from "@/components/motion";
import { SITE } from "@/lib/site";

const LENSES = [
  {
    title: "The number",
    detail:
      "Distance, near, or one lens that carries both. We read the power with you before a frame is chosen.",
  },
  {
    title: "The coat",
    detail:
      "Anti-reflective and screen comfort change by lens. We name what is on the pair in your hands.",
  },
  {
    title: "The fit after",
    detail:
      "A new power can sit differently. Bring the pair back for a tighten or a small alignment.",
  },
] as const;

export function EyeCheck() {
  return (
    <section id="eye-check" className="scroll-mt-24 bg-maroon py-20 text-ivory sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ivory/70">
              Lens and eye checkup
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              A free eye checkup, then the right lens
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-ivory/80">
              Book a complimentary eye check at the Virugambakkam store. We
              find a starting power for everyday glasses, then talk through
              the lens. For an eye condition, see a doctor. Message us to
              reserve a time.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <ImageFrameReveal className="sm:col-span-2 lg:col-span-2">
            <figure className="group relative aspect-[16/10] overflow-hidden bg-[#3a0c16]">
              <Image
                src="/images/care/eye-check.webp"
                alt="An eye checkup with a trial frame at the optical store"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </figure>
          </ImageFrameReveal>
          <ImageFrameReveal delay={0.06} className="h-full">
            <figure className="group relative aspect-[4/3] overflow-hidden bg-[#3a0c16] sm:aspect-auto sm:h-full">
              <Image
                src="/images/care/eye-child.webp"
                alt="A child wearing a sturdy pair of glasses"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </figure>
          </ImageFrameReveal>
          <ImageFrameReveal delay={0.1} className="h-full">
            <figure className="group relative aspect-[4/3] overflow-hidden bg-[#3a0c16] sm:aspect-auto sm:h-full">
              <Image
                src="/images/care/eye-senior.webp"
                alt="A man wearing everyday prescription glasses"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </figure>
          </ImageFrameReveal>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <ImageFrameReveal className="lg:col-span-5">
            <div className="group relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/care/lens-close.webp"
                alt="A clear spectacle lens in front of an eye"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
          </ImageFrameReveal>
          <div className="grid gap-6 lg:col-span-7">
            {LENSES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="border-t border-ivory/20 pt-4">
                  <h3 className="font-serif text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">{item.detail}</p>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <a
                href={SITE.whatsappHrefWithTopic(
                  "Hello Lenskarei Opticals, I would like to book a free eye checkup and ask about lenses at your Virugambakkam store."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-ivory px-6 py-3.5 text-sm font-medium tracking-wide text-maroon transition-all duration-200 hover:-translate-y-0.5 hover:bg-mist"
              >
                Book a free eye checkup
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
