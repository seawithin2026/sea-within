import Navigation from "@/components/layout/Navigation";

export const metadata = {
  title: "Ecstatic Dance — Sea Within Style",
  description: "Different beats. Different moves. Different people. One shared experience.",
};

const MEMBER_PAYMENT_URL = "https://buy.stripe.com/8x2eVdbJG2J1cp7gQKc3m02";
const GENERAL_PAYMENT_URL = "https://buy.stripe.com/4gM6oH3da4R9fBj2ZUc3m01";

export default function EcstaticDancePage() {
  const schedule = [
    ["5 minutes", "Welcome & warm-up", "A welcome and gentle stretches."],
    ["25 minutes", "Dance your way", "Your music. Your rhythm. Your freedom."],
    ["5 minutes", "Cool-down", "Stretch, breathe and settle."],
    ["10 minutes", "Connect & share", "Meet the people behind the movement."],
  ];

  const items = [
    "Your favourite music, ready on your phone",
    "Bluetooth headphones",
    "A laptop or tablet for Google Meet (a second device is recommended)",
    "Comfortable clothing",
    "Water and a yoga mat",
    "A safe space to move",
    "An open mind and a willingness to enjoy yourself",
  ];

  return (
    <main className="min-h-screen bg-sanctuary-dark text-sea-100">
      <Navigation />

      <section className="relative isolate overflow-hidden px-6 pb-24 pt-32">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-24 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-golden-400/5 blur-[140px]" />
          <div className="absolute right-0 top-[42rem] h-[360px] w-[360px] rounded-full bg-sea-400/10 blur-[130px]" />
        </div>

        <div className="mx-auto max-w-4xl">
          <header className="mb-20 text-center">
            <p className="mb-5 font-whisper text-sm uppercase tracking-[6px] text-golden-400/70">
              A Sea Within Gathering
            </p>
            <h1 className="mb-6 font-display text-4xl font-light leading-tight text-white md:text-6xl">
              Ecstatic Dance
              <span className="mt-2 block text-golden-400/85">Sea Within Style</span>
            </h1>
            <p className="mb-10 font-display text-2xl italic text-white/70 md:text-3xl">
              Listen to what moves you.
            </p>
            <div className="mx-auto mb-10 h-px w-24 bg-golden-400/50" />
            <p className="mx-auto max-w-2xl font-body text-lg leading-relaxed text-white/70">
              What if we could dance together without sharing the same music,
              following the same rhythm or learning the same choreography?
              What if we could simply let go and be ourselves?
            </p>
            <p className="mt-7 font-display text-2xl text-golden-400/90">
              We bring the space. You bring the music that moves you.
            </p>

{/* Event invitation video */}
<div className="mt-10 mb-12 mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl border border-golden-400/20 bg-black/30 shadow-[0_18px_50px_rgba(0,0,0,0.25)]">
  <video
    controls
    preload="metadata"
    playsInline
    className="block aspect-[9/16] h-auto w-full bg-black object-contain"
    aria-label="Ecstatic Dance — Sea Within Style event invitation video"
  >
    <source
      src="/videos/seawithin-ecstatic-dance.mp4"
      type="video/mp4"
    />
    Your browser does not support video playback.
  </video>
</div>


            <div className="mt-12 grid gap-4 border-y border-golden-400/20 py-7 text-center sm:grid-cols-3">
              <div>
                <p className="font-display text-xl text-golden-400">When</p>
                <p className="mt-2 text-white/75">Wednesday, December 16, 2026</p>
                <p className="text-sm text-white/50">7:30 PM AST (UTC−4)</p>
              </div>
              <div className="border-y border-golden-400/20 py-5 sm:border-x sm:border-y-0 sm:py-0">
                <p className="font-display text-xl text-golden-400">Where</p>
                <p className="mt-2 text-white/75">Online through Google Meet</p>
                <p className="text-sm text-white/50">Meeting details after registration</p>
              </div>
              <div>
                <p className="font-display text-xl text-golden-400">Duration</p>
                <p className="mt-2 text-white/75">45 minutes</p>
                <p className="text-sm text-white/50">Movement & connection</p>
              </div>
            </div>
          </header>

          <section className="mb-20">
            <h2 className="mb-5 font-display text-3xl font-light text-golden-400">
              Different beats. Different moves. Different people.
            </h2>
            <p className="font-body leading-relaxed text-white/65">
              Put on your headphones, play your favourite songs and let your
              body move in its own way. Everyone listens to their own music
              privately while we come together through Google Meet, sharing
              movement, energy and the joy of being ourselves.
            </p>
            <p className="mt-5 font-body leading-relaxed text-white/65">
              There is no choreography to learn and no rhythm to follow. Move
              standing, seated or however feels right for you. This is an
              invitation to participate, express yourself and enjoy a shared
              experience from wherever you are.
            </p>
            <p className="mt-6 font-display text-xl text-white/85">
              No choreography. No competition. No pressure. Just freedom, music and movement.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="mb-8 font-display text-3xl font-light text-golden-400">The experience</h2>
            <div className="space-y-0 border-l border-golden-400/30 pl-6">
              {schedule.map(([duration, title, description]) => (
                <div key={title} className="relative border-b border-white/10 py-5 last:border-b-0">
                  <span className="absolute -left-[1.72rem] top-7 h-2.5 w-2.5 rounded-full border border-golden-400 bg-sanctuary-dark" />
                  <p className="text-xs uppercase tracking-[2px] text-golden-400/70">{duration}</p>
                  <h3 className="mt-1 font-display text-xl text-white/90">{title}</h3>
                  <p className="mt-2 font-body leading-relaxed text-white/60">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-20">
            <h2 className="mb-6 font-display text-3xl font-light text-golden-400">What to bring</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-golden-400/15 bg-white/[0.025] p-4 text-white/70">
                  <span className="text-golden-400">✧</span>
                  <span className="font-body leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-20 rounded-2xl border border-golden-400/20 bg-black/15 p-6 md:p-8">
            <h2 className="mb-5 font-display text-3xl font-light text-golden-400">How it works</h2>
            <p className="font-body leading-relaxed text-white/65">
              Everyone plays their own music privately through their headphones.
              Music is not streamed or shared through Google Meet. Keep your
              meeting microphone muted while the music plays.
            </p>
            <p className="mt-4 font-body leading-relaxed text-white/65">
              For the smoothest setup, use your phone for music and a laptop or
              tablet for Google Meet. Your camera should be on so we can share
              the experience together. Take a break whenever you need.
            </p>
          </section>

          <section id="admission" className="mb-20 scroll-mt-24">
            <div className="mb-8 text-center">
              <p className="mb-3 font-whisper text-sm uppercase tracking-[5px] text-golden-400/65">
                Your place in the gathering
              </p>
              <h2 className="font-display text-3xl font-light text-golden-400 md:text-4xl">
                Choose your admission
              </h2>
              <p className="mt-4 font-body text-white/60">One-time payment in Canadian dollars.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col rounded-2xl border border-golden-400/30 bg-white/[0.025] p-7 text-center">
                <p className="font-display text-2xl text-white/90">Sea Within Members</p>
                <p className="mt-4 font-display text-5xl font-light text-golden-400">$10</p>
                <p className="mt-1 text-sm text-white/50">CAD · one-time admission</p>
                <p className="mb-7 mt-5 font-body text-sm leading-relaxed text-white/60">
                  Special admission for current Sea Within members.
                </p>
                <a href={MEMBER_PAYMENT_URL} className="btn-golden mt-auto block w-full py-4 text-center text-base">
                  Member Admission — $10
                </a>
              </div>

              <div className="flex flex-col rounded-2xl border border-golden-400/30 bg-white/[0.025] p-7 text-center">
                <p className="font-display text-2xl text-white/90">General Admission</p>
                <p className="mt-4 font-display text-5xl font-light text-golden-400">$20</p>
                <p className="mt-1 text-sm text-white/50">CAD · one-time admission</p>
                <p className="mb-7 mt-5 font-body text-sm leading-relaxed text-white/60">
                  Everyone is welcome. Reserve your place in the gathering.
                </p>
                <a href={GENERAL_PAYMENT_URL} className="btn-golden mt-auto block w-full py-4 text-center text-base">
                  General Admission — $20
                </a>
              </div>
            </div>
          
            <div className="mt-7 rounded-xl border border-golden-400/20 bg-white/[0.025] p-5 text-center">
              <h3 className="font-display text-xl text-golden-400">
                Your Meeting Link
              </h3>
              <p className="mx-auto mt-3 max-w-xl font-body leading-relaxed text-white/65">
                Your private Google Meet link and final event instructions
                will be emailed to registered participants a few days before
                the event. Please make sure you provide a valid email address
                when registering.
              </p>
            </div>

            <p className="mt-5 text-center text-xs leading-relaxed text-white/40">
              Payments are securely processed by Stripe. The member rate is intended for current Sea Within members.
            </p>

          </section>

          <section className="mb-16">
            <h2 className="mb-5 font-display text-3xl font-light text-golden-400">Respect & privacy</h2>
            <p className="font-body leading-relaxed text-white/65">
              Let&apos;s create a space where everyone feels welcome. Respect each
              person&apos;s individuality and personal space. Harassment,
              inappropriate behaviour, recording, screenshots, photography or
              sharing participant images are not permitted. Please keep the
              private meeting link to yourself.
            </p>
            <p className="mt-4 font-body leading-relaxed text-white/65">
              Please read the full{" "}
              <a href="/ecstatic-dance-terms" className="text-golden-400 underline decoration-golden-400/50 underline-offset-4 transition hover:text-golden-300">
                Event Participation Agreement, Terms & Conditions and Privacy Notice
              </a>{" "}
              before registering.
            </p>
          </section>

          <footer className="border-t border-golden-400/20 pt-12 text-center">
            <p className="font-display text-3xl font-light leading-snug text-white/90">
              Come as you are.
              <br />
              <span className="text-golden-400">Move as you feel. Be yourself.</span>
            </p>
            <p className="mx-auto mt-5 max-w-xl font-body leading-relaxed text-white/55">
              Different beats. Different moves. One world moving together.
            </p>
          
            <p className="mt-12 font-whisper text-sm uppercase tracking-[4px] text-golden-400/50">
              A Sea Within experience
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}
