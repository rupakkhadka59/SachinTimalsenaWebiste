import Image from "next/image";
import { ThemeToggle } from "@/components/common/ThemeToggle";

const navigation = [
  { href: "#vision", label: "Vision" },
  { href: "#manifesto", label: "Manifesto" },
  { href: "#achievements", label: "Achievements" },
  { href: "#media", label: "Media" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur dark:border-slate-300/80 dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-slate-300 dark:border-slate-700">
              <Image
                src="/images/sachin.jpg"
                alt="Sachin Timalsena"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-sky-600 dark:text-sky-600 dark:text-sky-400">
                Official Website
              </p>
              <p className="text-sm font-semibold sm:text-base">
                Sachin Timalsena
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 dark:text-slate-200 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-sky-600 dark:hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pl-4 border-l border-slate-300 dark:border-slate-700">
              <button className="rounded-full border border-slate-400 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 hover:border-sky-600 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300">
                EN / NE
              </button>
              <ThemeToggle />
            </div>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        {/* Hero */}
        <section className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-600 dark:text-sky-400">
              Vision for a stronger tomorrow
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              A new generation of{" "}
              <span className="bg-gradient-to-r from-sky-600 via-emerald-600 to-sky-700 dark:from-sky-400 dark:via-emerald-400 dark:to-sky-500 bg-clip-text text-transparent">
                accountable leadership
              </span>{" "}
              for our people.
            </h1>
            <p className="max-w-xl text-base text-slate-600 sm:text-lg dark:text-slate-300">
              Sachin Timalsena represents a politics of integrity, inclusion,
              and action. Focused on youth empowerment, economic opportunity,
              and transparent governance for every citizen.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#manifesto"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-700 dark:bg-sky-500 dark:shadow-sky-500/25 dark:hover:bg-sky-400"
              >
                Read Manifesto
              </a>
              <a
                href="#media"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:border-sky-600 hover:bg-slate-200 dark:border-slate-700/80 dark:bg-slate-100/60 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:bg-slate-900"
              >
                Watch Vision Film
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-4 py-2 text-sm font-medium text-slate-700 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
              >
                Join the Movement →
              </a>
            </div>

            <div className="flex flex-wrap gap-6 pt-4 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              <div>
                <p className="font-semibold text-slate-950 dark:text-slate-200">Youth First</p>
                <p>Creating real opportunities in education and jobs.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950 dark:text-slate-200">Clean Governance</p>
                <p>Ending corruption with transparency and accountability.</p>
              </div>
            </div>
          </div>

          <div className="relative h-[340px] overflow-hidden rounded-3xl border border-slate-300 bg-gradient-to-b from-slate-100 via-slate-100 to-slate-200 shadow-[0_40px_120px_rgba(2,132,199,0.15)] dark:border-slate-300 dark:border-slate-800 dark:bg-gradient-to-b dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 dark:shadow-[0_40px_120px_rgba(15,23,42,0.9)] sm:h-[420px]">
            <Image
              src="/images/sachin.jpg"
              alt="Sachin Timalsena speaking with supporters"
              fill
              priority
              className="object-cover opacity-95"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-200 via-slate-200/10 to-transparent dark:from-slate-950 dark:via-slate-950/10" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-xs text-slate-950 sm:text-sm dark:text-slate-200">
              <div>
                <p className="font-semibold">Listening to every voice</p>
                <p className="text-slate-700 dark:text-slate-300">
                  Community meetings across wards and municipalities.
                </p>
              </div>
              <div className="rounded-full bg-slate-200/90 px-4 py-2 text-right dark:bg-slate-900/70">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-600 dark:text-sky-400">
                  2026 Campaign
                </p>
                <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">
                  People Powered
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision */}
        <section
          id="vision"
          className="mt-20 scroll-mt-24 border-t border-slate-300/80 pt-16 dark:border-slate-300/80 dark:border-slate-800/80"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-600 dark:text-sky-400">
                Vision
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                A politics that works for{" "}
                <span className="text-sky-600 dark:text-sky-600 dark:text-sky-400">every family</span>, not just a
                few.
              </h2>
              <p className="text-slate-700 dark:text-slate-300">
                Our community deserves safe streets, quality public services,
                and leaders who show up when it matters most. Sachin&apos;s
                vision is to build a future where every young person has a fair
                chance, where public money is protected, and where government is
                truly accountable to the people.
              </p>
            </div>
            <div className="grid w-full max-w-xl gap-4 text-sm text-slate-700 dark:text-slate-300 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-300 bg-slate-100/60 p-4 dark:border-slate-300 dark:border-slate-800 dark:bg-slate-100/60 dark:bg-slate-900/40">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-600 dark:text-sky-400">
                  Community
                </p>
                <p className="mt-1 font-semibold text-slate-950 dark:text-slate-50">
                  Every ward represented
                </p>
                <p className="mt-2 text-sm">
                  Townhalls in every neighborhood, listening before legislating.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-300 bg-slate-100/60 p-4 dark:border-slate-300 dark:border-slate-800 dark:bg-slate-100/60 dark:bg-slate-900/40">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-600 dark:text-emerald-400">
                  Future
                </p>
                <p className="mt-1 font-semibold text-slate-950 dark:text-slate-50">
                  Youth at the center
                </p>
                <p className="mt-2 text-sm">
                  Policies shaped with students, workers, and young
                  entrepreneurs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Manifesto */}
        <section
          id="manifesto"
          className="mt-20 scroll-mt-24 border-t border-slate-300/80 pt-16 dark:border-slate-300/80 dark:border-slate-800/80"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-md space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-600 dark:text-sky-400">
                Manifesto
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Clear priorities for the{" "}
                <span className="text-sky-600 dark:text-sky-600 dark:text-sky-400">next five years</span>.
              </h2>
              <p className="text-slate-700 dark:text-slate-300">
                The manifesto is built on real conversations with families,
                youth, and frontline workers. These are the pillars that will
                guide every decision and every vote.
              </p>
            </div>

            <div className="grid w-full max-w-2xl gap-5 sm:grid-cols-2">
              <article className="group flex flex-col justify-between rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-5 transition hover:border-sky-400/80 hover:bg-slate-900">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                    Economy
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-50">
                    Jobs & local opportunity
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Support local businesses, create youth apprenticeships, and
                    invest in digital skills to prepare workers for the jobs of
                    tomorrow.
                  </p>
                </div>
                <p className="mt-4 text-xs text-slate-400">
                  Target: 10,000 new youth jobs and training placements.
                </p>
              </article>

              <article className="group flex flex-col justify-between rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-5 transition hover:border-sky-400/80 hover:bg-slate-900">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                    Youth Empowerment
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-50">
                    Seats at the table
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Establish youth councils, fund innovation labs, and ensure
                    that students and young workers are part of budget
                    decisions.
                  </p>
                </div>
                <p className="mt-4 text-xs text-slate-400">
                  Target: Youth representation in every major committee.
                </p>
              </article>

              <article className="group flex flex-col justify-between rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-5 transition hover:border-sky-400/80 hover:bg-slate-900">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-600 dark:text-purple-400">
                    Good Governance
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-50">
                    Zero tolerance for corruption
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Publish budgets, open tender data, and protect whistle
                    blowers to restore trust in public institutions.
                  </p>
                </div>
                <p className="mt-4 text-xs text-slate-400">
                  Target: 100% of projects tracked and published online.
                </p>
              </article>

              <article className="group flex flex-col justify-between rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-5 transition hover:border-sky-400/80 hover:bg-slate-900">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                    Public Services
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-50">
                    Health, education, dignity
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Strengthen public schools and health posts, and make sure
                    essential services reach every household, not only cities.
                  </p>
                </div>
                <p className="mt-4 text-xs text-slate-400">
                  Target: Measurable improvements in schools and clinics within
                  two years.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Achievements / Timeline */}
        <section
          id="achievements"
          className="mt-20 scroll-mt-24 border-t border-slate-300/80 dark:border-slate-800/80 pt-16"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-md space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
                Journey
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                A record of{" "}
                <span className="text-sky-600 dark:text-sky-400">service and action</span>.
              </h2>
              <p className="text-slate-700 dark:text-slate-300">
                From student organizing to grassroots campaigns, Sachin&apos;s
                work has always been rooted in people-powered movements and
                practical change.
              </p>
              <dl className="mt-6 grid grid-cols-3 gap-4 text-center text-xs sm:text-sm">
                <div className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50 px-3 py-3">
                  <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">
                    Years of service
                  </dt>
                  <dd className="mt-1 text-xl font-semibold text-sky-600 dark:text-sky-400">
                    8+
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50 px-3 py-3">
                  <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">
                    Volunteers
                  </dt>
                  <dd className="mt-1 text-xl font-semibold text-emerald-600 dark:text-emerald-400">
                    2k+
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50 px-3 py-3">
                  <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">
                    Wards reached
                  </dt>
                  <dd className="mt-1 text-xl font-semibold text-amber-600 dark:text-amber-400">
                    40+
                  </dd>
                </div>
              </dl>
            </div>

            <ol className="relative w-full max-w-2xl space-y-6 border-l border-slate-300/80 dark:border-slate-800/80 pl-6 text-sm text-slate-200">
              <li className="group">
                <div className="absolute -left-[9px] mt-1 h-4 w-4 rounded-full border-2 border-slate-900 bg-sky-400 shadow-[0_0_0_6px_rgba(56,189,248,0.25)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  2016
                </p>
                <h3 className="mt-1 text-base font-semibold">
                  Started as student organizer
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Led campaigns for affordable education and fair scholarships
                  at local institutions.
                </p>
              </li>
              <li className="group">
                <div className="absolute -left-[9px] mt-[4.25rem] h-4 w-4 rounded-full border-2 border-slate-900 bg-emerald-400/90 shadow-[0_0_0_6px_rgba(52,211,153,0.20)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  2019
                </p>
                <h3 className="mt-1 text-base font-semibold">
                  Community relief coordination
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Mobilized youth volunteers to deliver emergency relief during
                  floods and crises across multiple wards.
                </p>
              </li>
              <li className="group">
                <div className="absolute -left-[9px] mt-[8.75rem] h-4 w-4 rounded-full border-2 border-slate-900 bg-purple-400/90 shadow-[0_0_0_6px_rgba(192,132,252,0.20)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  2022
                </p>
                <h3 className="mt-1 text-base font-semibold">
                  Digital governance advocate
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Championed open-data initiatives and transparent procurement
                  in local bodies.
                </p>
              </li>
              <li className="group">
                <div className="absolute -left-[9px] mt-[13.25rem] h-4 w-4 rounded-full border-2 border-slate-900 bg-amber-400/90 shadow-[0_0_0_6px_rgba(251,191,36,0.20)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  2026 and beyond
                </p>
                <h3 className="mt-1 text-base font-semibold">
                  A mandate from the people
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Standing for office with a clear plan, a transparent manifesto
                  and a movement built from the ground up.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* Media / Videos */}
        <section
          id="media"
          className="mt-20 scroll-mt-24 border-t border-slate-300/80 dark:border-slate-800/80 pt-16"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-md space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
                Media
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Stories from{" "}
                <span className="text-sky-600 dark:text-sky-400">the campaign trail</span>.
              </h2>
              <p className="text-slate-700 dark:text-slate-300">
                Watch short films, speeches, and interviews that capture the
                energy of this movement and the people behind it.
              </p>
            </div>
            <div className="flex w-full max-w-2xl flex-col gap-6">
              <div className="aspect-video overflow-hidden rounded-3xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/ZH-fx49Wh_0"
                  title="Vision film"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="grid gap-4 text-sm text-slate-200 sm:grid-cols-2">
                <article className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                    Press
                  </p>
                  <h3 className="mt-1 text-base font-semibold">
                    “A new generation of leadership”
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Coverage of Sachin&apos;s youth-focused agenda in local and
                    national outlets.
                  </p>
                </article>
                <article className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                    Voices
                  </p>
                  <h3 className="mt-1 text-base font-semibold">
                    Supporters speak
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Hear from students, workers and families about why they are
                    joining this campaign.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Join */}
        <section
          id="contact"
          className="mt-20 scroll-mt-24 border-t border-slate-300/80 dark:border-slate-800/80 pt-16"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
            <div className="max-w-xl space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-600 dark:text-sky-400">
                Join the Movement
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Be part of{" "}
                <span className="text-sky-600 dark:text-sky-400">what comes next</span>.
              </h2>
              <p className="text-slate-700 dark:text-slate-300">
                Whether you can volunteer an hour a week, host a neighborhood
                conversation, or simply stay informed, your voice matters. Leave
                your details and the team will reach out.
              </p>
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60 px-3 py-2 text-sm text-slate-50 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/40"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60 px-3 py-2 text-sm text-slate-50 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/40"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300"
                  >
                    Email (optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60 px-3 py-2 text-sm text-slate-50 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/40"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300"
                  >
                    How would you like to help?
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="Share your ideas, skills, or questions..."
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60 px-3 py-2 text-sm text-slate-50 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/40"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
                >
                  Submit Details
                </button>
                <p className="text-xs text-slate-400">
                  By submitting, you agree to be contacted by the campaign team.
                  Your information will be kept confidential.
                </p>
              </form>
            </div>

            <div className="space-y-5 rounded-3xl border border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60 p-6 text-sm">
              <h3 className="text-base font-semibold text-slate-50">
                Campaign Office
              </h3>
              <div className="space-y-2 text-slate-300">
                <p>Office Name / Location Placeholder</p>
                <p>City, Province</p>
              </div>
              <div className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Email
                  </p>
                  <a
                    href="mailto:info@sachintimalsena.com"
                    className="mt-1 block text-sky-600 dark:text-sky-400 hover:text-sky-300"
                  >
                    info@sachintimalsena.com
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Phone
                  </p>
                  <a
                    href="tel:+97798XXXXXXXX"
                    className="mt-1 block text-sky-600 dark:text-sky-400 hover:text-sky-300"
                  >
                    +977 98X XXX XXXX
                  </a>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Social
                </p>
                <div className="mt-2 flex flex-wrap gap-3 text-sm">
                  <a
                    href="#"
                    className="rounded-full border border-slate-700 px-3 py-1 text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                  >
                    Facebook
                  </a>
                  <a
                    href="#"
                    className="rounded-full border border-slate-700 px-3 py-1 text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                  >
                    Instagram
                  </a>
                  <a
                    href="#"
                    className="rounded-full border border-slate-700 px-3 py-1 text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                  >
                    X (Twitter)
                  </a>
                  <a
                    href="#"
                    className="rounded-full border border-slate-700 px-3 py-1 text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-300/80 dark:border-slate-800/80 bg-slate-950/95">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} Sachin Timalsena Campaign. All rights
            reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-sky-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-sky-300">
              Terms of Use
            </a>
            <a href="#top" className="hover:text-sky-300">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

