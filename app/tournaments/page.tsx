import type { Metadata } from "next";
import SafeImage from "../components/safe-image";

export const metadata: Metadata = {
  title: "Chess Tournaments in Satara",
  description:
    "Explore tournament details and photo highlights from Kingslayer Chess Club in Satara.",
  alternates: {
    canonical: "/tournaments",
  },
};

const tournamentPhotos = Array.from({ length: 8 }, (_, index) => ({
  src: `/tmt_1/${index + 1}.jpeg`,
  alt: `Players and moments from the tournament, photo ${index + 1}`,
}));

const tournamentResults = [
  {
    name: "U14 Tournament",
    detail: "21 November 2026 · Under-14",
    href: "https://s3.chess-results.com/tnr1546628.aspx?lan=1&art=0&SNode=S0",
  },
  {
    name: "Rapid Tournament",
    detail: "View the rapid tournament standings",
    href: "https://s1.chess-results.com/tnr1547441.aspx?lan=1&art=0&SNode=S0",
  },
  {
    name: "Blitz Tournament",
    detail: "22 November 2026 · Open",
    href: "https://s3.chess-results.com/tnr1548395.aspx?lan=1&SNode=S0",
  },
];

export default function TournamentsPage() {
  return (
    <section className="light-section px-4 py-24 text-black">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-zinc-500">
            Hosted by Kingslayer Chess Club
          </p>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            Tournament details &amp; highlights.
          </h1>
        </div>

        <section aria-labelledby="upcoming-tournament" className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-700">
                Upcoming tournament
              </p>
              <h2 id="upcoming-tournament" className="mt-2 text-2xl font-black">
                2nd KSCC Semi Classical One Day U17/Open tournament
              </h2>
            </div>
            <span className="border border-amber-500/40 bg-amber-300/30 px-3 py-1 text-xs font-black uppercase tracking-wide">
              25–27 December 2026
            </span>
          </div>
          <article className="grid overflow-hidden border border-black/10 bg-zinc-950 text-white shadow-[10px_10px_0_rgba(24,24,27,.12)] md:grid-cols-[.8fr_1.2fr]">
            <div className="relative min-h-80 bg-black sm:min-h-96">
              <SafeImage
                src="https://images.kingslayerchessclub.in/storage/tmt_2/tmt2.jpeg"
                alt="Upcoming Kingslayers Chess Club tournament brochure"
                fallbackSrc="/tmt2.jpeg"
                width={1024}
                height={1536}
                className="h-full w-full object-contain"
                sizes="(max-width: 768px) 100vw, 35vw"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-300">
                Semi-classical · Satara
              </p>
              <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                One day tournaments
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="border border-white/15 bg-white/5 p-4">
                  <p className="text-sm font-bold text-amber-300">25 December</p>
                  <p className="mt-1 text-lg font-black">U17 Tournament</p>
                  <p className="mt-1 text-sm text-zinc-400">30 players · 5 rounds</p>
                </div>
                <div className="border border-white/15 bg-white/5 p-4">
                  <p className="text-sm font-bold text-amber-300">27 December</p>
                  <p className="mt-1 text-lg font-black">Open Tournament</p>
                  <p className="mt-1 text-sm text-zinc-400">30 players · 5 rounds</p>
                </div>
              </div>
              <dl className="mt-5 grid gap-x-4 gap-y-3 border-t border-white/15 pt-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-bold text-white">First round</dt>
                  <dd className="mt-1 text-zinc-400">9:30 AM</dd>
                </div>
                <div>
                  <dt className="font-bold text-white">Open time control</dt>
                  <dd className="mt-1 text-zinc-400">25 + 10</dd>
                </div>
                <div>
                  <dt className="font-bold text-white">Venue</dt>
                  <dd className="mt-1 text-zinc-400">
                    Balaji Prestige, 3rd Floor, Powai Naka, Satara
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-white">Entry fee</dt>
                  <dd className="mt-1 text-zinc-400">₹400 · KSCC members ₹360</dd>
                </div>
              </dl>
              <a
                href="tel:+918390237763"
                className="mt-6 inline-flex min-h-12 items-center justify-center bg-amber-300 px-5 font-black text-black transition hover:bg-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              >
                Call the club · 83902 37763
              </a>
            </div>
          </article>
        </section>

        <section aria-labelledby="chess-camp" className="mt-10">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-700">
              Upcoming event
            </p>
            <h2 id="chess-camp" className="mt-2 text-2xl font-black">
              Chess camp registration open
            </h2>
          </div>
          <article className="grid overflow-hidden border border-black/10 bg-zinc-950 text-white shadow-[10px_10px_0_rgba(24,24,27,.12)] md:grid-cols-[.8fr_1.2fr]">
            <div className="relative min-h-80 bg-black sm:min-h-96">
              <SafeImage
                src="https://images.kingslayerchessclub.in/storage/tmt_2/camp.jpeg"
                alt="Kingslayer Chess Club chess camp registration poster"
                width={1024}
                height={1536}
                className="h-full w-full object-contain"
                sizes="(max-width: 768px) 100vw, 35vw"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-300">
                Kingslayer Chess Club
              </p>
              <p className="mt-3 text-2xl font-black sm:text-3xl">
                Chess Camp
              </p>
              <dl className="mt-6 grid gap-x-4 gap-y-4 border-t border-white/15 pt-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-bold text-white">Date</dt>
                  <dd className="mt-1 text-zinc-400">26 December 2026</dd>
                </div>
                <div>
                  <dt className="font-bold text-white">Registration</dt>
                  <dd className="mt-1 text-zinc-400">Through WhatsApp only</dd>
                </div>
              </dl>
              <p className="mt-6 border-t border-white/15 pt-5 text-sm leading-6 text-zinc-300">
                <span className="font-bold text-amber-300">Special offer:</span>{" "}
                Get an extra 10% discount when you register for all 3 events.
              </p>
              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="text-sm font-bold text-white">
                  Enquiries &amp; registration
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href="https://wa.me/918390237763?text=Hi%2C%20I%27d%20like%20to%20register%20for%20the%20chess%20camp%20on%2026%20December%202026."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center bg-amber-300 px-5 font-black text-black transition hover:bg-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-amber-300"
                  >
                    Aniket Bapat · 8390237763
                  </a>
                  <a
                    href="https://wa.me/917397941495?text=Hi%2C%20I%27d%20like%20to%20register%20for%20the%20chess%20camp%20on%2026%20December%202026."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center border border-white/30 px-5 font-black text-white transition hover:border-amber-300 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
                  >
                    Rehan Mahat · 7397941495
                  </a>
                </div>
              </div>
            </div>
          </article>
        </section>

        <section aria-labelledby="upcoming-tournaments" className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-700">
                Past tournament
              </p>
              <h2 id="upcoming-tournaments" className="mt-2 text-2xl font-black">
                1st KSCC Semi Classical One Day U14/Open tournament
              </h2>
            </div>
            <span className="border border-amber-500/40 bg-amber-300/30 px-3 py-1 text-xs font-black uppercase tracking-wide">
              21–22 November 2026
            </span>
          </div>
          <article className="grid overflow-hidden border border-black/10 bg-zinc-950 text-white shadow-[10px_10px_0_rgba(24,24,27,.12)] md:grid-cols-[.8fr_1.2fr]">
            <div className="relative min-h-80 bg-black sm:min-h-96">
              <SafeImage
                src="https://images.kingslayerchessclub.in/storage/tmt_1/tmt1.jpeg"
                alt="Kingslayers Chess Club semi-classical one day tournament brochure"
                width={1024}
                height={1536}
                className="h-full w-full object-contain"
                sizes="(max-width: 768px) 100vw, 35vw"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-300">
                Semi-classical · Satara
              </p>
              <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                One day tournaments
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="border border-white/15 bg-white/5 p-4">
                  <p className="text-sm font-bold text-amber-300">21 November</p>
                  <p className="mt-1 text-lg font-black">U14 Tournament</p>
                  <p className="mt-1 text-sm text-zinc-400">30 players · 5 rounds</p>
                </div>
                <div className="border border-white/15 bg-white/5 p-4">
                  <p className="text-sm font-bold text-amber-300">22 November</p>
                  <p className="mt-1 text-lg font-black">Open Tournament</p>
                  <p className="mt-1 text-sm text-zinc-400">30 players · 5 rounds</p>
                </div>
              </div>
              <dl className="mt-5 grid gap-x-4 gap-y-3 border-t border-white/15 pt-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-bold text-white">First round</dt>
                  <dd className="mt-1 text-zinc-400">9:30 AM</dd>
                </div>
                <div>
                  <dt className="font-bold text-white">Open time control</dt>
                  <dd className="mt-1 text-zinc-400">25 + 10</dd>
                </div>
                <div>
                  <dt className="font-bold text-white">Venue</dt>
                  <dd className="mt-1 text-zinc-400">
                    Balaji Prestige, 3rd Floor, Powai Naka, Satara
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-white">Entry fee</dt>
                  <dd className="mt-1 text-zinc-400">₹400 · KSCC members ₹360</dd>
                </div>
              </dl>
              <a
                href="tel:+918390237763"
                className="mt-6 inline-flex min-h-12 items-center justify-center bg-amber-300 px-5 font-black text-black transition hover:bg-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              >
                Call the club · 83902 37763
              </a>
            </div>
          </article>
        </section>

        <section aria-labelledby="blitz-tournament" className="mt-16">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-700">
              Past tournament · Kingslayers Chess Club
            </p>
            <h2 id="blitz-tournament" className="mt-2 text-3xl font-black">
              Blitz tournament
            </h2>
          </div>
          <article className="grid overflow-hidden border border-black/10 bg-zinc-950 text-white shadow-[10px_10px_0_rgba(24,24,27,.12)] md:grid-cols-[.8fr_1.2fr]">
            <div className="relative min-h-96 bg-black">
              <SafeImage
                src="https://images.kingslayerchessclub.in/storage/tmt_1/tmt_1_b.jpeg"
                alt="Blitz tournament poster showing the date, venue, entry fee, and prize structure"
                loading="eager"
                width={1024}
                height={1536}
                className="h-full w-full object-contain"
                sizes="(max-width: 768px) 100vw, 35vw"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-300">
                Open category · Blitz format
              </p>
              <p className="mt-3 text-2xl font-black">22nd November 2026</p>
              <dl className="mt-6 grid gap-x-4 gap-y-4 border-t border-white/15 pt-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-bold text-white">First round</dt>
                  <dd className="mt-1 text-zinc-400">5:30 PM</dd>
                </div>
                <div>
                  <dt className="font-bold text-white">Entry fee</dt>
                  <dd className="mt-1 text-zinc-400">₹150</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-bold text-white">Venue</dt>
                  <dd className="mt-1 text-zinc-400">
                    Balaji Prestige, 3rd Floor, near Sayali Hotel, Powai Naka,
                    Satara (AC Hall)
                  </dd>
                </div>
              </dl>
              <div className="mt-6 border-t border-white/15 pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-black">Prize structure</h3>
                  <p className="font-bold text-amber-300">₹5,000 total</p>
                </div>
                <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm text-zinc-300 sm:grid-cols-2">
                  <li>1st place · ₹1,500</li>
                  <li>2nd place · ₹1,000</li>
                  <li>3rd place · ₹750</li>
                  <li>4th place · ₹500</li>
                  <li>5th place · ₹250</li>
                  <li>Best Woman · ₹250</li>
                  <li>Best KSCC · ₹250</li>
                  <li>Best Under-14 · ₹250</li>
                  <li>Best Unrated · ₹250</li>
                </ul>
              </div>
              <p className="mt-6 border-t border-white/15 pt-5 text-sm text-zinc-400">
                Open to all chess enthusiasts.
              </p>
            </div>
          </article>
        </section>

        <section aria-labelledby="tournament-gallery" className="mt-14">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-700">
              Tournament conducted on 21st and 22nd November 2026
            </p>
            <h2 id="tournament-gallery" className="mt-2 text-3xl font-black">
              Tournament photo gallery
            </h2>
            <p className="mt-3 leading-7 text-zinc-700">
              Photos from the tournament weekend, including the Blitz tournament.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tournamentPhotos.map((photo, index) => (
              <figure
                key={photo.src}
                className="overflow-hidden border border-black/10 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] bg-zinc-200">
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-300 hover:scale-105"
                  />
                </div>
                <figcaption className="px-3 py-2 text-sm font-semibold text-zinc-700">
                  Tournament · Photo {index + 1}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="tournament-results" className="mt-16">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-700">
              Official standings
            </p>
            <h2 id="tournament-results" className="mt-2 text-3xl font-black">
              Tournament results
            </h2>
            <p className="mt-3 leading-7 text-zinc-700">
              Choose an event to view its results on Chess-Results.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {tournamentResults.map((result) => (
              <a
                key={result.name}
                href={result.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${result.name} results on Chess-Results (opens in a new tab)`}
                className="group flex min-h-48 flex-col border border-black/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-amber-400 hover:shadow-[8px_8px_0_rgba(251,191,36,.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
              >
                <span className="text-xs font-black uppercase tracking-[0.16em] text-zinc-500">
                  Chess-Results
                </span>
                <span className="mt-4 flex items-center justify-between gap-3 text-xl font-black">
                  {result.name}
                  <span
                    aria-hidden="true"
                    className="text-2xl text-amber-600 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    ↗
                  </span>
                </span>
                <span className="mt-2 text-sm leading-6 text-zinc-600">
                  {result.detail}
                </span>
                <span className="mt-auto pt-5 text-sm font-bold text-amber-800">
                  View results
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
