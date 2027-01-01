export function WhyParticipating() {
  return (
    <section className="relative py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-coral">
              POWERED BY CURIOSITY · DRIVEN BY COMMUNITY
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-navy sm:text-5xl">
              Why Varsity Tribe Exists
            </h2>
            <p className="mt-8 text-xl leading-relaxed text-slate-600">
              Real financial fluency doesn&apos;t come from dry textbooks—it comes from peers
              debating ideas, mentors sharing lived lessons, and members taking what they learn back
              to schools and campuses. Throughout 2026, Tribe proved that when young people own the
              conversation around money, investing, and risk, the entire community grows sharper
              together.
            </p>
          </div>
          <div className="relative h-96 lg:h-[32rem] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="/photos/tribe/tribe-mega-nithin-karthik.jpg"
              alt="Zerodha Varsity Tribe community meetup with Nithin Kamath and Karthik Rangappa"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-navy/5 mix-blend-multiply rounded-3xl pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
