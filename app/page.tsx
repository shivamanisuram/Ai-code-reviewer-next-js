const reviewChecks = [
  "Security issues",
  "Code quality",
  "Performance",
  "Readability",
];

const metrics = [
  { label: "Review depth", value: "AI assisted" },
  { label: "Stack", value: "Next.js 16" },
  { label: "Auth", value: "GitHub OAuth" },
];

const findings = [
  {
    title: "Risk summary",
    body: "Highlights bugs, missing validation, and unsafe patterns before code reaches production.",
  },
  {
    title: "Actionable feedback",
    body: "Turns long code snippets into concise review notes that developers can apply quickly.",
  },
  {
    title: "Recruiter ready",
    body: "Built with a modern App Router stack, typed components, Prisma models, and deployment workflow.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-zinc-950">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between border-b border-zinc-200 pb-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">
              AI Code Reviewer
            </p>
            <h1 className="font-heading text-2xl font-bold tracking-normal sm:text-3xl">
              Chai Code Review Studio
            </h1>
          </div>
          <a
            className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm transition hover:border-rose-300 hover:text-rose-700"
            href="https://github.com/shivamanisuram/Ai-code-reviewer-next-js"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub
          </a>
        </nav>

        <div className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1.04fr_0.96fr] lg:py-12">
          <div className="space-y-7">
            <div className="max-w-3xl space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
                Full stack Next.js assignment
              </p>
              <h2 className="font-heading text-4xl font-black leading-tight tracking-normal text-zinc-950 sm:text-5xl lg:text-6xl">
                Review code faster with focused AI feedback.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-zinc-600">
                A recruiter-friendly Next.js project for submitting code,
                surfacing review findings, and supporting GitHub-authenticated
                developer workflows with Prisma backed data models.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-md bg-rose-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-rose-800"
                href="https://shivamanisuram.github.io/Ai-code-reviewer-next-js/"
                target="_blank"
                rel="noreferrer"
              >
                Open live demo
              </a>
              <a
                className="rounded-md border border-zinc-300 bg-white px-5 py-3 text-sm font-bold text-zinc-900 shadow-sm transition hover:border-zinc-500"
                href="#features"
              >
                See features
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div
                  className="border-l-2 border-rose-600 bg-white px-4 py-3 shadow-sm"
                  key={metric.label}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-base font-bold text-zinc-950">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-zinc-200 bg-white p-5 shadow-xl shadow-zinc-200/70">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  Pull request scan
                </p>
                <h3 className="mt-1 text-xl font-bold">review-summary.ts</h3>
              </div>
              <span className="rounded-md bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
                Ready
              </span>
            </div>

            <div className="space-y-4 py-5">
              {reviewChecks.map((check, index) => (
                <div
                  className="flex items-center justify-between rounded-md border border-zinc-200 px-4 py-3"
                  key={check}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-md bg-zinc-100 text-sm font-black text-rose-700">
                      {index + 1}
                    </span>
                    <p className="font-semibold">{check}</p>
                  </div>
                  <span className="text-sm font-semibold text-zinc-500">
                    Checked
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-md bg-zinc-950 p-4 font-mono text-sm leading-6 text-zinc-100">
              <p className="text-emerald-300">review.status = &quot;complete&quot;</p>
              <p>issues.high = 0</p>
              <p>issues.medium = 2</p>
              <p>next.action = &quot;ship with notes&quot;</p>
            </div>
          </div>
        </div>

        <section
          className="grid gap-4 border-t border-zinc-200 py-6 md:grid-cols-3"
          id="features"
        >
          {findings.map((finding) => (
            <article className="bg-white p-5 shadow-sm" key={finding.title}>
              <h3 className="text-lg font-bold">{finding.title}</h3>
              <p className="mt-3 leading-7 text-zinc-600">{finding.body}</p>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
