import { site } from "@/data/site";

export default function HomePage() {
  return (
    <main className="tile-wall flex min-h-dvh flex-col justify-between px-6 py-12 md:px-10 md:py-16">
      <p className="font-body text-lg italic text-brass">
        Sejak {site.founded} &mdash; {site.origin}
      </p>

      <div>
        <h1 className="-ml-[0.06em] font-display text-[22vw] leading-[0.8] tracking-[-0.05em] md:text-[13rem]">
          Alleyway
          <br />
          Muse
        </h1>
        <p className="mt-8 max-w-[34ch] text-xl leading-relaxed">
          Situsnya sedang dibangun. Sementara ini kabar terbaru ada di
          Instagram.
        </p>
      </div>

      <div className="flex flex-wrap gap-x-8 gap-y-2 font-display">
        <a
          href={site.contact.instagramUrl}
          className="border-b-2 border-brass pb-0.5 transition-colors hover:border-plaster"
        >
          {site.contact.instagram}
        </a>
        <a
          href={`mailto:${site.contact.email}`}
          className="border-b-2 border-transparent pb-0.5 text-plaster-dim transition-colors hover:border-tile-500"
        >
          {site.contact.email}
        </a>
      </div>
    </main>
  );
}
