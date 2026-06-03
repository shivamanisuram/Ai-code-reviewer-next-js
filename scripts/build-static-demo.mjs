import { mkdir, writeFile } from "node:fs/promises";

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Chai AI Code Reviewer</title>
    <meta
      name="description"
      content="A recruiter-ready AI code review project built with Next.js, Prisma, and Better Auth."
    />
    <style>
      :root {
        color-scheme: light;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: #f7f7f4;
        color: #09090b;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        background: #f7f7f4;
      }

      main {
        min-height: 100vh;
      }

      .shell {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        width: min(100%, 72rem);
        margin: 0 auto;
        padding: 1.5rem 1.25rem;
      }

      nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        border-bottom: 1px solid #e4e4e7;
        padding-bottom: 1.25rem;
      }

      .eyebrow {
        margin: 0;
        color: #be123c;
        font-size: 0.8rem;
        font-weight: 800;
        letter-spacing: 0.18em;
        text-transform: uppercase;
      }

      h1,
      h2,
      h3,
      p {
        margin-top: 0;
      }

      h1 {
        margin-bottom: 0;
        font-size: clamp(1.45rem, 3vw, 2rem);
      }

      .github-link,
      .primary-link,
      .secondary-link {
        display: inline-flex;
        min-height: 2.75rem;
        align-items: center;
        justify-content: center;
        border-radius: 0.375rem;
        padding: 0.75rem 1rem;
        font-weight: 800;
        text-decoration: none;
      }

      .github-link,
      .secondary-link {
        border: 1px solid #d4d4d8;
        background: #ffffff;
        color: #18181b;
      }

      .primary-link {
        background: #be123c;
        color: #ffffff;
      }

      .hero {
        display: grid;
        flex: 1;
        grid-template-columns: 1.04fr 0.96fr;
        gap: 2rem;
        align-items: center;
        padding: 3rem 0;
      }

      .hero-copy {
        max-width: 44rem;
      }

      .section-label {
        color: #71717a;
        font-size: 0.82rem;
        font-weight: 800;
        letter-spacing: 0.2em;
        text-transform: uppercase;
      }

      h2 {
        margin-bottom: 1rem;
        font-size: clamp(2.6rem, 7vw, 4.5rem);
        line-height: 1.02;
        letter-spacing: 0;
      }

      .lead {
        max-width: 42rem;
        color: #52525b;
        font-size: 1.12rem;
        line-height: 1.8;
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin-top: 1.75rem;
      }

      .metrics,
      .features {
        display: grid;
        gap: 0.8rem;
      }

      .metrics {
        grid-template-columns: repeat(3, 1fr);
        margin-top: 2rem;
      }

      .metric,
      .feature {
        background: #ffffff;
        box-shadow: 0 1px 2px rgb(24 24 27 / 0.08);
      }

      .metric {
        border-left: 2px solid #e11d48;
        padding: 0.9rem 1rem;
      }

      .metric span {
        display: block;
        color: #71717a;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }

      .metric strong {
        display: block;
        margin-top: 0.3rem;
      }

      .panel {
        border: 1px solid #e4e4e7;
        background: #ffffff;
        box-shadow: 0 1.4rem 2.6rem rgb(24 24 27 / 0.14);
        padding: 1.25rem;
      }

      .panel-head,
      .check {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }

      .panel-head {
        border-bottom: 1px solid #e4e4e7;
        padding-bottom: 1rem;
      }

      .panel-head h3 {
        margin-bottom: 0;
        font-size: 1.35rem;
      }

      .ready {
        border-radius: 0.375rem;
        background: #ecfdf5;
        color: #047857;
        font-weight: 800;
        padding: 0.35rem 0.75rem;
      }

      .checks {
        display: grid;
        gap: 0.9rem;
        padding: 1.2rem 0;
      }

      .check {
        border: 1px solid #e4e4e7;
        border-radius: 0.375rem;
        padding: 0.9rem 1rem;
      }

      .check div {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 800;
      }

      .check b {
        display: inline-flex;
        width: 2rem;
        height: 2rem;
        align-items: center;
        justify-content: center;
        border-radius: 0.375rem;
        background: #f4f4f5;
        color: #be123c;
      }

      .check span {
        color: #71717a;
        font-weight: 700;
      }

      pre {
        margin: 0;
        overflow: auto;
        border-radius: 0.375rem;
        background: #09090b;
        color: #f4f4f5;
        font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
        line-height: 1.7;
        padding: 1rem;
      }

      pre .ok {
        color: #6ee7b7;
      }

      .features {
        grid-template-columns: repeat(3, 1fr);
        border-top: 1px solid #e4e4e7;
        padding-top: 1.5rem;
      }

      .feature {
        padding: 1.25rem;
      }

      .feature h3 {
        margin-bottom: 0.65rem;
      }

      .feature p {
        margin-bottom: 0;
        color: #52525b;
        line-height: 1.7;
      }

      @media (max-width: 820px) {
        nav,
        .panel-head,
        .check {
          align-items: flex-start;
          flex-direction: column;
        }

        .hero,
        .metrics,
        .features {
          grid-template-columns: 1fr;
        }

        h2 {
          font-size: clamp(2.2rem, 12vw, 3.2rem);
        }
      }
    </style>
  </head>
  <body>
    <main>
      <section class="shell">
        <nav>
          <div>
            <p class="eyebrow">AI Code Reviewer</p>
            <h1>Chai Code Review Studio</h1>
          </div>
          <a class="github-link" href="https://github.com/shivamanisuram/Ai-code-reviewer-next-js">View GitHub</a>
        </nav>

        <div class="hero">
          <div>
            <div class="hero-copy">
              <p class="section-label">Full stack Next.js assignment</p>
              <h2>Review code faster with focused AI feedback.</h2>
              <p class="lead">
                A recruiter-friendly Next.js project for submitting code, surfacing review findings, and supporting
                GitHub-authenticated developer workflows with Prisma backed data models.
              </p>
            </div>

            <div class="actions">
              <a class="primary-link" href="https://github.com/shivamanisuram/Ai-code-reviewer-next-js">Open repository</a>
              <a class="secondary-link" href="#features">See features</a>
            </div>

            <div class="metrics">
              <div class="metric"><span>Review depth</span><strong>AI assisted</strong></div>
              <div class="metric"><span>Stack</span><strong>Next.js 16</strong></div>
              <div class="metric"><span>Auth</span><strong>GitHub OAuth</strong></div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <div>
                <p class="section-label">Pull request scan</p>
                <h3>review-summary.ts</h3>
              </div>
              <span class="ready">Ready</span>
            </div>

            <div class="checks">
              <div class="check"><div><b>1</b>Security issues</div><span>Checked</span></div>
              <div class="check"><div><b>2</b>Code quality</div><span>Checked</span></div>
              <div class="check"><div><b>3</b>Performance</div><span>Checked</span></div>
              <div class="check"><div><b>4</b>Readability</div><span>Checked</span></div>
            </div>

            <pre><span class="ok">review.status = "complete"</span>
issues.high = 0
issues.medium = 2
next.action = "ship with notes"</pre>
          </div>
        </div>

        <section class="features" id="features">
          <article class="feature">
            <h3>Risk summary</h3>
            <p>Highlights bugs, missing validation, and unsafe patterns before code reaches production.</p>
          </article>
          <article class="feature">
            <h3>Actionable feedback</h3>
            <p>Turns long code snippets into concise review notes that developers can apply quickly.</p>
          </article>
          <article class="feature">
            <h3>Recruiter ready</h3>
            <p>Built with a modern App Router stack, typed components, Prisma models, and deployment workflow.</p>
          </article>
        </section>
      </section>
    </main>
  </body>
</html>`;

await mkdir("out", { recursive: true });
await writeFile("out/index.html", html);
