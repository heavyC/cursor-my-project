export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-zinc-950">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] bg-sky-300/70 lg:block motion-safe:animate-[fade-in_900ms_ease-out_both] motion-reduce:animate-none"
        aria-hidden="true"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 motion-safe:animate-[fade-up_700ms_ease-out_both] motion-reduce:animate-none">
        <a
          href="#"
          aria-label="CentralHub home"
          className="inline-flex items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-sky-500 text-white shadow-sm">
            <span className="text-sm font-semibold" aria-hidden="true">
              C
            </span>
          </span>
          <span className="text-lg font-semibold tracking-tight">CentralHub</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-zinc-700 md:flex">
          <a
            href="#customers"
            aria-label="Customers"
            className="rounded-md px-1 py-1 transition-colors hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
          >
            Customers
          </a>
          <a
            href="#pricing"
            aria-label="Pricing"
            className="rounded-md px-1 py-1 transition-colors hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
          >
            Pricing
          </a>
          <a
            href="#resources"
            aria-label="Resources"
            className="rounded-md px-1 py-1 transition-colors hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
          >
            Resources
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#login"
            aria-label="Login"
            className="hidden rounded-full px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 sm:inline-flex"
          >
            Login
          </a>
          <a
            href="#signup"
            aria-label="Sign up"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
          >
            Sign Up
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-10 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-14">
        <section className="flex flex-col items-start">
          <div className="flex items-center gap-3 text-sm text-zinc-700 motion-safe:animate-[fade-up_700ms_ease-out_both] motion-safe:[animation-delay:120ms] motion-reduce:animate-none">
            <div className="flex -space-x-2">
              <div className="h-8 w-8 rounded-full border border-white bg-zinc-200 shadow-sm" />
              <div className="h-8 w-8 rounded-full border border-white bg-zinc-300 shadow-sm" />
              <div className="h-8 w-8 rounded-full border border-white bg-zinc-200 shadow-sm" />
              <div className="h-8 w-8 rounded-full border border-white bg-zinc-300 shadow-sm" />
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5" aria-label="Five star rating">
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
              </div>
              <span className="text-zinc-600">Loved by 10,000+ creators</span>
            </div>
          </div>

          <h1 className="mt-7 max-w-xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-zinc-950 sm:text-6xl motion-safe:animate-[fade-up_800ms_ease-out_both] motion-safe:[animation-delay:200ms] motion-reduce:animate-none">
            Centralize your{" "}
            <span className="relative inline-block">
              <span
                className="absolute inset-x-0 bottom-1 -z-10 h-6 rounded-sm bg-gradient-to-r from-sky-300/70 via-sky-200/70 to-sky-300/70 bg-[length:200%_200%] sm:bottom-2 sm:h-8 motion-safe:animate-[shimmer_3s_ease-in-out_infinite] motion-reduce:animate-none"
                aria-hidden="true"
              />
              online presence
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-lg leading-8 text-zinc-600 motion-safe:animate-[fade-up_800ms_ease-out_both] motion-safe:[animation-delay:320ms] motion-reduce:animate-none">
            Bring your links, socials, content, and calls-to-action into one clean
            page. CentralHub makes it easy to share everything that matters—fast.
          </p>

          <div className="mt-8 flex w-full max-w-md items-center gap-3 rounded-full border border-zinc-200 bg-white p-2 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 motion-safe:animate-[fade-up_800ms_ease-out_both] motion-safe:[animation-delay:440ms] motion-reduce:animate-none motion-reduce:transition-none">
            <div className="flex min-w-0 flex-1 items-center gap-2 px-2">
              <span className="text-sm font-medium text-sky-600">centralhub.io/</span>
              <input
                aria-label="Choose your CentralHub handle"
                placeholder="your-name"
                className="w-full min-w-0 bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none"
              />
            </div>
            <button
              type="button"
              aria-label="Claim your handle"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
            >
              Claim
            </button>
          </div>

          <div className="mt-6 w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 motion-safe:animate-[fade-up_800ms_ease-out_both] motion-safe:[animation-delay:560ms] motion-reduce:animate-none motion-reduce:transition-none">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="h-11 w-11 rounded-full bg-gradient-to-br from-sky-400 to-violet-400"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-zinc-950">
                    Alex Rivera
                  </div>
                  <div className="truncate text-sm text-zinc-500">
                    centralhub.io/alex
                  </div>
                </div>
              </div>

              <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700">
                Example
              </span>
            </div>

            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Creator & builder. I share weekly resources, projects, and ways to work
              with me.
            </p>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Socials
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="#"
                  aria-label="Alex Rivera on LinkedIn"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.45 20.45h-3.55v-5.56c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.66H9.31V9h3.41v1.56h.05c.47-.9 1.63-1.86 3.36-1.86 3.59 0 4.25 2.36 4.25 5.43v6.32ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
                  </svg>
                </a>

                <a
                  href="#"
                  aria-label="Alex Rivera on Instagram"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7.5 2.75h9A4.75 4.75 0 0 1 21.25 7.5v9A4.75 4.75 0 0 1 16.5 21.25h-9A4.75 4.75 0 0 1 2.75 16.5v-9A4.75 4.75 0 0 1 7.5 2.75Zm0 1.5A3.25 3.25 0 0 0 4.25 7.5v9A3.25 3.25 0 0 0 7.5 19.75h9a3.25 3.25 0 0 0 3.25-3.25v-9A3.25 3.25 0 0 0 16.5 4.25h-9Zm10.25 2a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 1.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                  </svg>
                </a>

                <a
                  href="#"
                  aria-label="Alex Rivera on X"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.9 2.75h2.6l-5.68 6.49 6.68 11.01h-5.23l-4.1-6.7-5.87 6.7H4.7l6.08-6.95L4.3 2.75h5.36l3.71 6.12 5.53-6.12Zm-.9 15.97h1.44L8.9 4.2H7.36L18 18.72Z" />
                  </svg>
                </a>

                <a
                  href="#"
                  aria-label="Alex Rivera on YouTube"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M21.6 7.2a3 3 0 0 0-2.11-2.12C17.66 4.5 12 4.5 12 4.5s-5.66 0-7.49.58A3 3 0 0 0 2.4 7.2 31.1 31.1 0 0 0 2 12c.03 1.62.16 3.23.4 4.8a3 3 0 0 0 2.11 2.12c1.83.58 7.49.58 7.49.58s5.66 0 7.49-.58a3 3 0 0 0 2.11-2.12c.24-1.57.37-3.18.4-4.8a31.1 31.1 0 0 0-.4-4.8ZM10.25 15.02V8.98L15.5 12l-5.25 3.02Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="mt-4 grid gap-2">
              <a
                href="#"
                aria-label="Example link: Newsletter"
                className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber-200/80 text-xs">
                    ✉︎
                  </span>
                  Newsletter
                </span>
                <span
                  className="text-zinc-400 transition-colors group-hover:text-zinc-600"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>

              <a
                href="#"
                aria-label="Example link: Book a call"
                className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-200/80 text-xs">
                    ☎︎
                  </span>
                  Book a call
                </span>
                <span
                  className="text-zinc-400 transition-colors group-hover:text-zinc-600"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>

              <a
                href="#"
                aria-label="Example link: Latest video"
                className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-rose-200/80 text-xs">
                    ▶︎
                  </span>
                  Latest video
                </span>
                <span
                  className="text-zinc-400 transition-colors group-hover:text-zinc-600"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-600 motion-safe:animate-[fade-up_800ms_ease-out_both] motion-safe:[animation-delay:680ms] motion-reduce:animate-none">
            <div className="inline-flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              No credit card required
            </div>
            <div className="inline-flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full bg-sky-500"
                aria-hidden="true"
              />
              Launch in minutes
            </div>
            <div className="inline-flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full bg-violet-500"
                aria-hidden="true"
              />
              Beautiful templates
            </div>
          </div>
        </section>

        <section className="relative flex items-center justify-center lg:justify-end motion-safe:animate-[fade-in_900ms_ease-out_both] motion-safe:[animation-delay:200ms] motion-reduce:animate-none">
          <div className="pointer-events-none absolute -left-10 top-10 hidden h-44 w-44 rounded-full bg-violet-300/40 blur-2xl lg:block motion-safe:animate-[float-slow_6s_ease-in-out_infinite] motion-reduce:animate-none" />
          <div className="pointer-events-none absolute left-14 bottom-10 hidden h-44 w-44 rounded-full bg-emerald-300/40 blur-2xl lg:block motion-safe:animate-[float-slow_7s_ease-in-out_infinite] motion-safe:[animation-delay:700ms] motion-reduce:animate-none" />

          <div className="relative w-full max-w-md">
            <div className="absolute -left-8 top-20 hidden h-10 w-10 rounded-full bg-violet-300 lg:block motion-safe:animate-[float-slow_5.5s_ease-in-out_infinite] motion-reduce:animate-none" />
            <div className="absolute -right-6 bottom-20 hidden h-10 w-10 rounded-full bg-rose-300 lg:block motion-safe:animate-[float-slow_6.5s_ease-in-out_infinite] motion-safe:[animation-delay:450ms] motion-reduce:animate-none" />
            <div className="absolute right-8 top-10 hidden h-10 w-10 rounded-full bg-amber-200 lg:block motion-safe:animate-[float-slow_7.5s_ease-in-out_infinite] motion-safe:[animation-delay:900ms] motion-reduce:animate-none" />

            <div className="relative mx-auto w-full rounded-[2.5rem] border border-zinc-200 bg-white p-4 shadow-[0_25px_60px_-25px_rgba(0,0,0,0.25)] transition-transform duration-500 hover:-translate-y-1 motion-safe:animate-[fade-up_900ms_ease-out_both] motion-safe:[animation-delay:260ms] motion-reduce:animate-none motion-reduce:transition-none motion-safe:animate-[float-slow_8s_ease-in-out_infinite] motion-safe:[animation-delay:1200ms]">
              <div className="flex items-center justify-between px-2 pt-1">
                <div className="inline-flex items-center gap-2 text-xs text-zinc-500">
                  <span className="inline-block h-2 w-2 rounded-full bg-zinc-300" />
                  <span className="inline-block h-2 w-2 rounded-full bg-zinc-300" />
                  <span className="inline-block h-2 w-2 rounded-full bg-zinc-300" />
                </div>
                <div className="text-xs font-medium text-zinc-600">CentralHub</div>
                <div className="text-xs text-zinc-400" aria-hidden="true">
                  ☰
                </div>
              </div>

              <div className="mt-4 flex flex-col items-center px-4 pb-3">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-sky-400 to-violet-400" />
                <div className="mt-3 text-lg font-semibold text-zinc-950">
                  Your Name
                </div>
                <div className="mt-1 text-center text-sm leading-6 text-zinc-500">
                  Share your links. Grow your audience. Convert with one page.
                </div>
                <div className="mt-3 flex items-center gap-4 text-zinc-500">
                  <span className="text-sm" aria-hidden="true">
                    in
                  </span>
                  <span className="text-sm" aria-hidden="true">
                    ◎
                  </span>
                  <span className="text-sm" aria-hidden="true">
                    𝕏
                  </span>
                  <span className="text-sm" aria-hidden="true">
                    ⦿
                  </span>
                </div>

                <div className="mt-6 grid w-full gap-3">
                  <button
                    type="button"
                    aria-label="Primary link button"
                    className="h-12 w-full rounded-2xl bg-violet-300/80 text-sm font-semibold text-zinc-950 shadow-sm transition-colors hover:bg-violet-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                  >
                    Email
                  </button>
                  <button
                    type="button"
                    aria-label="Secondary link button"
                    className="h-12 w-full rounded-2xl bg-sky-300/80 text-sm font-semibold text-zinc-950 shadow-sm transition-colors hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                  >
                    Folder
                  </button>
                  <button
                    type="button"
                    aria-label="Tertiary link button"
                    className="h-12 w-full rounded-2xl bg-emerald-300/80 text-sm font-semibold text-zinc-950 shadow-sm transition-colors hover:bg-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                  >
                    Link
                  </button>
                  <button
                    type="button"
                    aria-label="Media link button"
                    className="h-12 w-full rounded-2xl bg-rose-300/80 text-sm font-semibold text-zinc-950 shadow-sm transition-colors hover:bg-rose-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                  >
                    Media
                  </button>
                  <button
                    type="button"
                    aria-label="Mailing list link button"
                    className="h-12 w-full rounded-2xl bg-amber-200/90 text-sm font-semibold text-zinc-950 shadow-sm transition-colors hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30"
                  >
                    Mailing List
                  </button>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -left-4 top-10 hidden rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 shadow-sm lg:block">
              Your bio
            </div>
            <div className="pointer-events-none absolute -left-6 bottom-14 hidden rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 shadow-sm lg:block">
              Your links
            </div>
            <div className="pointer-events-none absolute -right-6 top-12 hidden rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 shadow-sm lg:block">
              Your pages
            </div>
            <div className="pointer-events-none absolute -right-6 bottom-20 hidden rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 shadow-sm lg:block">
              Your posts
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
