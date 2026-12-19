import type { ReactNode } from "react";
import { Diagram } from "./Diagrams";
import Highlight from "../generic/Highlights";
import Command from "./Command";

const sectionTitle =
  "mb-5 text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl";
const prose = "space-y-4 text-base leading-8 text-slate-300 sm:text-lg";
const sourceLink =
  "text-[#f47742] underline decoration-[#f47742]/50 underline-offset-4 hover:decoration-[#f47742]";

export default function AIUsagePage() {
  return (
    <article className="mx-auto max-w-5xl px-5 py-10 text-slate-100 sm:px-8 sm:py-5">
      <header className="mb-12">
        <h1 className="mb-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          How I use <Highlight>AI</Highlight>
        </h1>
        <div className={prose}>
          <p>
            I graduated in 2021, just before AI coding tools became widely used,
            and that timing has shaped how I approach them today. I’m open to
            new ways of working, but I still take the time to understand the
            <Highlight> logic behind the code I ship</Highlight>.
          </p>
          <p>
            That helps me make changes confidently, prevent bugs and fix them
            quickly when they do arise. It also helps me recognise when
            something an AI flags as a mistake was actually a deliberate
            decision based on context it doesn’t have.
          </p>
          <p>
            I see AI as a tool to help me explore solutions, challenge my
            thinking and move faster, rather than a replacement for my own
            <Highlight> engineering judgement</Highlight>. Ultimately, I’m
            responsible for the quality of the code I publish.
          </p>
        </div>
        <Diagram
          file="developer-ownership.png"
          alt="Developer provides requirements and context, the AI suggests and drafts, then the developer reviews and either refines or ships the verified code."
          width={1440}
          height={510}
        />
      </header>

      <section
        aria-labelledby="ai-workflow"
        className="border-t border-slate-700/60 py-12"
      >
        <h2 id="ai-workflow" className={sectionTitle}>
          My development workflow
        </h2>
        <div className={prose}>
          <p>
            When I work with AI, I break problems down into steps during
            planning, then implement them one at a time, testing and reviewing
            the code as I go. This gives me more control over the code I publish
            and makes it easier to identify where something has gone wrong.
          </p>
        </div>
        <Diagram
          file="implementation-loop.png"
          alt="Plan, implement, test and review. Failed checks return to implementation; successful checks lead to planning the next task."
          width={1440}
          height={635}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-700/60 bg-[#111c2e]/70 p-6">
            <h3 className="mb-3 text-xl font-semibold text-slate-100">
              <Highlight>Planning</Highlight>
            </h3>
            <p className="leading-relaxed text-slate-300">
              Before writing code, I establish what I’m trying to achieve, what
              already exists and what needs to change. I use AI to explore
              different approaches, identify dependencies, potential edge cases
              and trade-offs. I then break the work into smaller tasks with
              clear acceptance criteria, so I know what a successful
              implementation should look like.
            </p>
          </div>
          <div className="rounded-xl border border-slate-700/60 bg-[#111c2e]/70 p-6">
            <h3 className="mb-3 text-xl font-semibold text-slate-100">
              <Highlight>Implementation</Highlight>
            </h3>
            <p className="leading-relaxed text-slate-300">
              I focus on one task at a time and give the AI the relevant
              requirements, files and constraints. I review the changes as
              they’re made, making sure the code fits the existing architecture
              and is something I can understand and maintain. Smaller changes
              also make it easier to isolate problems or revert a decision.
            </p>
          </div>
          <div className="rounded-xl border border-slate-700/60 bg-[#111c2e]/70 p-6">
            <h3 className="mb-3 text-xl font-semibold text-slate-100">
              <Highlight>Testing</Highlight>
            </h3>
            <p className="leading-relaxed text-slate-300">
              I test the expected behaviour, edge cases and failure scenarios
              rather than assuming that generated code works. Depending on the
              change, this can involve unit or integration tests, type checks,
              linting and manually testing the feature. If something fails, I
              aim to understand why before asking the AI to change it.
            </p>
          </div>
          <div className="rounded-xl border border-slate-700/60 bg-[#111c2e]/70 p-6">
            <h3 className="mb-3 text-xl font-semibold text-slate-100">
              <Highlight>Reviewing</Highlight>
            </h3>
            <p className="leading-relaxed text-slate-300">
              Passing tests is important, but it isn’t the only measure of good
              code. I also review readability, unnecessary complexity and
              whether the implementation actually meets the original
              requirements. Once I’m satisfied, I move on to the next task.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="ai-context"
        className="border-t border-slate-700/60 py-12"
      >
        <h2 id="ai-context" className={sectionTitle}>
          Managing AI context
        </h2>
        <div className={prose}>
          <p>
            Something I also take into consideration is how the quality of an
            AI’s responses can change throughout a session. A
            <Highlight> context window</Highlight> is the amount of information
            a model can work with at once, including instructions, conversation
            history, code and tool outputs.
          </p>
          <p>
            Early in a focused session, the AI can often follow instructions and
            reason about the code more consistently. This is sometimes referred
            to as the <Highlight>smart zone</Highlight>. As the session grows,
            important information can become harder for the model to use
            reliably, leading to what is known as the
            <Highlight> dumb zone</Highlight>.
          </p>
        </div>
        <Diagram
          file="context-degradation.png"
          alt="Conceptual curve showing reliability declining as context accumulates, potentially well before the context window limit."
          width={1440}
          height={730}
        />
        <div className={prose}>
          <p>
            This gradual decline, often called
            <Highlight> attention degradation</Highlight>, can be difficult to
            notice. The AI may ignore a requirement, repeat a mistake it has
            already corrected or make a confident claim that contradicts the
            code. These are signs to reassess the session, rather than
            continually add more instructions.
          </p>
          <p>
            The technical context limit and the point at which responses become
            less reliable are not the same thing. Some practitioners suggest a
            range of 125,000–150,000 tokens on frontier models, but this is
            debated and varies with the model, task and context. I treat it as a
            guideline, not a fixed threshold.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="ai-sessions"
        className="border-t border-slate-700/60 py-12"
      >
        <h2 id="ai-sessions" className={sectionTitle}>
          Compaction
        </h2>
        <div className={prose}>
          <p>
            Rather than carrying unrelated work through one long conversation, I
            aim to keep <Highlight>one focused task per session</Highlight>. For
            larger features, I split the work into stages and carry forward only
            what the next stage needs.
          </p>
          <p>
            Tools such as Claude Code and GitHub Copilot support
            <Highlight> context compaction</Highlight> through the{" "}
            <Command>/compact</Command> slash command. It replaces much of the
            conversation history with a shorter summary, helping free up context
            without starting the task from scratch. I can specify which
            decisions and requirements the summary should preserve.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="ai-summary"
        className="border-t border-slate-700/60 py-12"
      >
        <h2 id="ai-summary" className={sectionTitle}>
          My approach in summary
        </h2>
        <div className={prose}>
          <p>
            For me, using AI effectively is not just about generating code
            faster. It’s about knowing how to
            <Highlight> break down a problem</Highlight>, give the AI the right
            context, evaluate its output and recognise when a different approach
            is needed. I want to benefit from what AI can do while maintaining
            the understanding and confidence to change, debug and maintain the
            software myself.
          </p>
        </div>
        <div className="mt-8 border-t border-slate-700/60 pt-5 text-sm leading-7 text-slate-400">
          <p>
            Further reading:{" "}
            <a
              className={sourceLink}
              href="https://www.aihero.dev/ai-coding-dictionary/smart-zone"
              target="_blank"
              rel="noopener noreferrer"
            >
              AI Hero — Smart zone
            </a>
            {" · "}
            <a
              className={sourceLink}
              href="https://www.aihero.dev/ai-coding-dictionary/attention-degradation"
              target="_blank"
              rel="noopener noreferrer"
            >
              Attention degradation
            </a>
            {" · "}
            <a
              className={sourceLink}
              href="https://code.claude.com/docs/en/how-claude-code-works"
              target="_blank"
              rel="noopener noreferrer"
            >
              Claude Code
            </a>
            {" · "}
            <a
              className={sourceLink}
              href="https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Copilot CLI
            </a>
            {" · "}
            <a
              className={sourceLink}
              href="https://cursor.com/changelog/1-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cursor commands
            </a>
          </p>
        </div>
      </section>
    </article>
  );
}
