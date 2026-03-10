import {
  Terminal,
  Eye,
  Layers,
  Zap,
  Shield,
  Keyboard,
  BookOpen,
  Download,
} from "lucide-react";

function Header() {
  return (
    <header className="flex items-center justify-between h-16 px-12 border-b border-stone-200 bg-stone-50">
      <div className="flex items-center gap-2">
        <span className="font-mono text-xl font-semibold text-green-600">~</span>
        <span className="text-lg font-bold text-stone-900">decode</span>
      </div>
      <nav className="flex items-center gap-8">
        <a href="#features" className="text-[13px] text-stone-500 hover:text-stone-900 transition-colors">
          features
        </a>
        <a href="#how-it-works" className="text-[13px] text-stone-500 hover:text-stone-900 transition-colors">
          how it works
        </a>
        <a href="#pricing" className="text-[13px] text-stone-500 hover:text-stone-900 transition-colors">
          pricing
        </a>
      </nav>
      <div className="flex items-center gap-4">
        <a href="#" className="text-[13px] text-stone-600 hover:text-stone-900 transition-colors">
          log in
        </a>
        <a
          href="#"
          className="bg-stone-900 text-stone-50 text-[13px] font-medium px-4 py-2 rounded-lg hover:bg-stone-700 transition-colors"
        >
          download
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="flex flex-col items-center gap-12 pt-[120px] pb-20 px-12 bg-stone-50">
      <div className="flex flex-col items-center gap-6 max-w-[900px]">
        {/* Badge */}
        <div className="flex items-center gap-2 bg-stone-100 border border-stone-200 rounded-full px-3.5 py-1.5">
          <span className="w-2 h-2 rounded-full bg-green-600" />
          <span className="text-xs font-medium text-stone-600">
            google maps for your terminal
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-[52px] font-bold leading-[1.15] text-center text-stone-900">
          you&apos;re still driving.
          <br />
          you never feel lost.
        </h1>

        {/* Subline */}
        <p className="max-w-[700px] text-lg text-stone-600 text-center leading-[1.6]">
          when you&apos;re running a long agentic session, decode narrates what&apos;s
          happening in plain language in real time. like a navigator. you stay in
          flow, the sidebar keeps you oriented.
        </p>

        {/* CTA Row */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="bg-stone-900 text-stone-50 text-[15px] font-medium px-8 py-4 rounded-lg hover:bg-stone-700 transition-colors"
          >
            download for mac
          </a>
          <a
            href="#"
            className="text-[15px] text-stone-600 px-7 py-3.5 rounded-lg border border-stone-300 hover:border-stone-500 transition-colors"
          >
            view docs
          </a>
        </div>
      </div>

      {/* Terminal Mockup */}
      <TerminalMockup />
    </section>
  );
}

function TerminalMockup() {
  return (
    <div className="w-[1000px] h-[540px] bg-[#111111] rounded-xl border border-stone-300 shadow-[0_16px_60px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col">
      {/* Title Bar */}
      <div className="flex items-center gap-2 h-10 px-4 bg-term-bar border-b border-term-border shrink-0">
        <span className="w-3 h-3 rounded-full bg-red-500" />
        <span className="w-3 h-3 rounded-full bg-amber-500" />
        <span className="w-3 h-3 rounded-full bg-green-500" />
        <span className="font-mono text-[11px] text-term-muted ml-2">
          decode — claude code session
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 min-h-0">
        {/* Terminal Area */}
        <div className="flex-1 flex flex-col gap-1.5 p-4 bg-term font-mono text-xs">
          <span className="text-green-500">$ claude --continue</span>
          <span className="text-term-text">&gt; Reading src/api/auth.ts...</span>
          <span className="text-term-text">
            &gt; Editing src/api/auth.ts (lines 42-67)
          </span>
          <span className="text-term-text">
            &gt; Running npm test -- --filter=auth
          </span>
          <span className="text-green-500">
            &nbsp; PASS &nbsp;tests/auth.test.ts (12 passed)
          </span>
          <span className="text-term-text">
            &gt; Reading src/middleware/rateLimit.ts...
          </span>
          <span className="text-term-text">
            &gt; Creating src/middleware/tokenBucket.ts
          </span>
          <div className="w-2 h-4 bg-green-500 mt-1" />
        </div>

        {/* Narration Sidebar */}
        <div className="w-80 bg-stone-50 border-l border-stone-200 flex flex-col gap-5 p-5 shrink-0">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500 tracking-wider uppercase">
              Navigator
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <span className="text-[11px] font-medium text-green-400">
                Watching
              </span>
            </div>
          </div>

          {/* Narration Entry 1 */}
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-stone-400">2 min ago</span>
            <p className="text-xs text-stone-700 leading-[1.65]">
              Refactored auth to JWT. All 12 tests passing. Staying on the route
              you set.
            </p>
          </div>

          {/* Narration Entry 2 */}
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-medium text-green-600">
              Just now
            </span>
            <p className="text-xs text-stone-900 leading-[1.65]">
              Now building a token bucket rate limiter. Reading existing code
              first. No drift from your original intent.
            </p>
          </div>

          {/* Status Bar */}
          <div className="flex items-center justify-between bg-stone-100 border border-stone-200 rounded-lg px-3.5 py-2.5">
            <span className="text-[11px] font-semibold text-green-600">
              On Route
            </span>
            <span className="text-[11px] text-stone-400">4m 32s</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProblemSection() {
  return (
    <section className="border-t border-stone-200 bg-stone-50 py-[100px] px-[120px]">
      <div className="flex flex-col items-center gap-16">
        <span className="text-xs font-medium text-stone-400 tracking-wider">
          // the insight
        </span>

        <div className="flex gap-12 w-full">
          {/* Left */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold leading-[1.2] text-stone-900">
              gps didn&apos;t make you
              <br />a worse driver.
            </h2>
          </div>

          {/* Right */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-lg text-green-600">&gt;</span>
              <p className="text-base text-stone-600 leading-[1.7]">
                it made you a more confident one — because you stopped worrying
                about getting lost and focused on driving. decode does the same
                thing for agentic sessions.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-lg text-green-600">&gt;</span>
              <p className="text-base text-stone-600 leading-[1.7]">
                the terminal output is still there. the agent is still doing the
                work. but there&apos;s a calm, human-readable layer alongside it that
                tells you where you are, what just happened, and if anything&apos;s
                drifting. you don&apos;t have to watch it. it&apos;s just there.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "run your session",
      desc: "launch claude code, codex, or any agent inside decode. it\u2019s a full native terminal \u2014 nothing changes about your workflow. you\u2019re still the driver.",
    },
    {
      num: "02",
      title: "the sidebar narrates",
      desc: "decode reads the session output in real time and translates it into plain language. not error explanation after the fact \u2014 continuous orientation while you work.",
    },
    {
      num: "03",
      title: "you stay in flow",
      desc: "glance at the sidebar like you\u2019d glance at a map. is it on track? did something break? you\u2019ll know without scrolling back through 500 lines of output.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="bg-stone-100 border-y border-stone-200 py-[100px] px-[120px]"
    >
      <div className="flex flex-col gap-16">
        <span className="text-xs font-medium text-stone-400 tracking-wider">
          // how it works
        </span>
        <h2 className="text-[32px] font-bold text-stone-900">
          a navigator for agentic sessions
        </h2>

        <div className="flex gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex-1 bg-stone-50 rounded-xl border border-stone-200 p-6 flex flex-col gap-4"
            >
              <span className="text-[32px] font-semibold text-green-600">
                {step.num}
              </span>
              <span className="text-base font-semibold text-stone-900">
                {step.title}
              </span>
              <p className="text-[13px] text-stone-600 leading-[1.65]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const col1 = [
    {
      icon: Terminal,
      title: "native macos terminal",
      desc: "not electron. not a wrapper. a real terminal emulator built in swift with gpu-accelerated rendering.",
    },
    {
      icon: Eye,
      title: "real-time narration",
      desc: "the narration engine watches your session and tells you what\u2019s happening in plain language. continuously, not on demand.",
    },
    {
      icon: Layers,
      title: "multi-session aware",
      desc: "run multiple agent sessions in parallel. each gets its own narration stream. switch tabs and stay oriented across all of them.",
    },
    {
      icon: BookOpen,
      title: "obsidian sync",
      desc: "every session\u2019s narration gets saved to your obsidian vault automatically. a searchable logbook of everything you\u2019ve built \u2014 what the agent did, what changed, and why.",
    },
  ];

  const col2 = [
    {
      icon: Zap,
      title: "zero-config detection",
      desc: "decode automatically detects claude code, codex, aider, and other agent frameworks. no setup, no config files.",
    },
    {
      icon: Shield,
      title: "intent verification",
      desc: "narration flags when the agent drifts from your original intent. catch misalignment before it compounds into wasted work.",
    },
    {
      icon: Keyboard,
      title: "keyboard-first",
      desc: "every action has a keybinding. split panes, toggle narration, jump sessions \u2014 all without touching the mouse.",
    },
  ];

  return (
    <section id="features" className="bg-stone-50 py-[100px] px-[120px]">
      <div className="flex flex-col gap-16">
        <span className="text-xs font-medium text-stone-400 tracking-wider">
          // features
        </span>
        <h2 className="text-[28px] font-bold text-stone-900">
          built for developers who trust the agent
          <br />
          but can&apos;t fully watch it
        </h2>

        <div className="flex gap-6">
          <div className="flex-1 flex flex-col gap-6">
            {col1.map((f) => (
              <FeatureCard key={f.title} icon={f.icon} title={f.title} desc={f.desc} />
            ))}
          </div>
          <div className="flex-1 flex flex-col gap-6">
            {col2.map((f) => (
              <FeatureCard key={f.title} icon={f.icon} title={f.title} desc={f.desc} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ComponentType<{ className?: string; size?: number }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-stone-50 rounded-xl border border-stone-200 p-6 flex flex-col gap-3">
      <Icon size={20} className="text-green-600" />
      <span className="text-sm font-semibold text-stone-900">{title}</span>
      <p className="text-xs text-stone-600 leading-[1.65]">{desc}</p>
    </div>
  );
}

function FinalCTA() {
  return (
    <section className="bg-stone-900 py-[120px] flex flex-col items-center gap-8">
      <h2 className="text-[40px] font-bold text-stone-50 text-center leading-[1.3] max-w-[800px]">
        stop scrolling back.
        <br />
        start navigating.
      </h2>
      <p className="text-sm text-stone-500">free during beta. macos 14+.</p>
      <div className="flex items-center gap-3">
        <a
          href="#"
          className="flex items-center gap-2 bg-stone-50 text-stone-900 text-sm font-medium px-8 py-4 rounded-lg hover:bg-white transition-colors"
        >
          <Download size={16} />
          download for mac
        </a>
        <a
          href="#"
          className="text-sm text-stone-400 px-8 py-4 rounded-lg border border-[#4A4A45] hover:border-stone-500 transition-colors"
        >
          star on github
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="flex items-center justify-between h-20 px-12 bg-stone-900 border-t border-[#2E2E2E]">
      <span className="text-sm font-semibold text-stone-600">~ decode</span>
      <div className="flex items-center gap-8">
        {["github", "docs", "changelog", "twitter"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-xs text-stone-600 hover:text-stone-400 transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="font-sans">
      <Header />
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <Features />
      <FinalCTA />
      <Footer />
    </main>
  );
}
