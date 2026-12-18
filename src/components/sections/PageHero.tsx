import Image from "next/image";

interface Props {
  eyebrow: string;
  title: string;
  image: string;
  imagePosition?: string;
}

export default function PageHero({
  eyebrow,
  title,
  image,
  imagePosition = "center",
}: Props) {
  return (
    <section className="relative flex h-[72svh] min-h-[520px] items-end overflow-hidden">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: imagePosition }}
        className="animate-ken-burns object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-ink-900 via-ink-900/30 to-ink-950/30"
      />
      <div className="container-luxe relative pb-16 md:pb-24">
        <p
          className="eyebrow animate-fade-up flex items-center gap-4"
          style={{ animationDelay: "150ms" }}
        >
          <span aria-hidden className="h-px w-10 bg-brass" />
          {eyebrow}
        </p>
        <h1
          className="animate-fade-up mt-6 max-w-4xl font-serif text-5xl leading-[1.02] font-extralight tracking-[-0.015em] text-gold sm:text-6xl md:text-7xl xl:text-8xl"
          style={{ animationDelay: "300ms" }}
        >
          {title}
        </h1>
      </div>
    </section>
  );
}
