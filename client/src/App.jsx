
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Globe,
  Bot,
  Smartphone,
  Cloud,
  Send,
  LoaderCircle,
  CheckCircle2,
  Layers3,
  ShieldCheck,
  Download
} from "lucide-react";

import { submitInquiry } from "./services/api";

const services = [
  {
    name: "Web Development",
    icon: Globe,
    desc: "Websites, portals and scalable platforms"
  },
  {
    name: "AI Automation",
    icon: Bot,
    desc: "Intelligent workflows and AI-powered tools"
  },
  {
    name: "Mobile Application",
    icon: Smartphone,
    desc: "Android and iOS experiences"
  },
  {
    name: "Cloud Solutions",
    icon: Cloud,
    desc: "Cloud infrastructure and integrations"
  }
];

const budgets = [
  "Under ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹5,00,000",
  "Above ₹5,00,000"
];

const timelines = [
  "Within 1 month",
  "1 - 3 months",
  "3 - 6 months",
  "Flexible"
];

const features = [
  "User authentication",
  "Admin dashboard",
  "Payment integration",
  "Analytics",
  "Notifications",
  "Third-party APIs"
];

const steps = [
  "Service",
  "Requirements",
  "Planning",
  "Contact",
  "Review"
];

const empty = {
  service: "",
  description: "",
  features: [],
  budget: "",
  timeline: "",
  name: "",
  email: "",
  company: ""
};

function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(empty);
  const [brief, setBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const update = (key, value) => {
    setForm((old) => ({
      ...old,
      [key]: value
    }));
  };

  const toggleFeature = (item) => {
    setForm((old) => ({
      ...old,
      features: old.features.includes(item)
        ? old.features.filter((feature) => feature !== item)
        : [...old.features, item]
    }));
  };

  const makeBrief = (data = form) => {
    return [
      "PROJECT DISCOVERY BRIEF",
      "=======================",
      "",
      `Service: ${data.service}`,
      `Project overview: ${data.description}`,
      `Requested features: ${
        data.features.length
          ? data.features.join(", ")
          : "To be discussed"
      }`,
      `Estimated budget: ${data.budget}`,
      `Preferred timeline: ${data.timeline}`,
      "",
      "CONTACT",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || "Not provided"}`,
      "",
      "This brief captures the initial requirements supplied by the prospective client. Scope, estimates and delivery commitments require follow-up discussion."
    ].join("\n");
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      email.trim()
    );
  };

  const valid = () => {
    if (step === 0) {
      return Boolean(form.service);
    }

    if (step === 1) {
      return form.description.trim().length >= 20;
    }

    if (step === 2) {
      return Boolean(form.budget && form.timeline);
    }

    if (step === 3) {
      return (
        form.name.trim().length >= 2 &&
        isValidEmail(form.email)
      );
    }

    return true;
  };

  const next = () => {
    setError("");

    if (!valid()) {
      if (step === 0) {
        setError(
          "Please select a service before continuing."
        );
      } else if (step === 1) {
        setError(
          "Please enter at least 20 characters describing your project."
        );
      } else if (step === 2) {
        setError(
          "Please select both budget and timeline."
        );
      } else if (step === 3) {
        setError(
          "Please enter your full name and a valid email address."
        );
      }

      return;
    }

    if (step === 3) {
      setBrief(makeBrief());
    }

    setStep((current) => Math.min(4, current + 1));
  };

  const back = () => {
    setError("");
    setStep((current) => Math.max(0, current - 1));
  };

  const downloadBrief = () => {
    const content = brief || makeBrief();

    const blob = new Blob(
      [content],
      { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "cynbit-project-brief.txt";

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
  };

  const submit = async () => {
    setError("");

    const finalBrief = (brief || makeBrief()).trim();

    if (finalBrief.length < 20) {
      setError(
        "Please review your project brief before submitting."
      );
      return;
    }

    setLoading(true);

    try {
      const data = await submitInquiry({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        projectBrief: finalBrief
      });

      setResult(data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        "Could not submit the inquiry. Check that the API and database are running, then try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm(empty);
    setBrief("");
    setResult(null);
    setStep(0);
    setError("");
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-[#11111b] px-4 py-3.5 text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/15";

  const option = (active) =>
    `w-full rounded-xl border p-4 text-left transition ${
      active
        ? "border-violet-400 bg-violet-500/10 shadow-[0_0_0_1px_rgba(167,139,250,.15)]"
        : "border-white/10 bg-white/[.025] hover:border-white/25 hover:bg-white/[.045]"
    }`;

  if (result) {
    return (
      <main className="grid min-h-screen place-items-center px-5 py-12">
        <section className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#11111b] p-8 text-center shadow-2xl md:p-12">

          <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-400">
            <CheckCircle2 size={34} />
          </div>

          <p className="text-xs font-bold tracking-[.2em] text-emerald-300">
            SUBMISSION RECEIVED
          </p>

          <h1 className="display mt-3 text-3xl font-extrabold">
            Your brief is ready.
          </h1>

          <p className="mt-3 text-zinc-400">
            Your project inquiry was saved successfully in the prototype database.
          </p>

          <div className="my-7 rounded-2xl border border-white/10 bg-black/20 p-5">
            <p className="text-xs tracking-widest text-zinc-500">
              REFERENCE ID
            </p>

            <p className="mt-2 text-2xl font-bold text-violet-300">
              {result.inquiryId}
            </p>
          </div>

          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-500"
          >
            Start another brief
          </button>

        </section>
      </main>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#09090f]">

      <div
        className="pointer-events-none fixed inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(109,40,217,.18), transparent 55%)"
        }}
      />

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">

        <a
          href="https://cynbit.in"
          className="display text-2xl font-extrabold tracking-tight"
        >
          cynbit<span className="text-violet-400">.</span>
        </a>

        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-[10px] font-bold tracking-[.16em] text-zinc-400">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          PROJECT DISCOVERY
        </div>

      </header>

      <main className="relative mx-auto max-w-4xl px-5 pb-16 pt-8 md:px-8 md:pt-12">

        <section className="mx-auto mb-10 max-w-2xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[.07] px-4 py-2 text-xs font-semibold text-violet-200">
            <Sparkles size={14} />
            LET'S BUILD SOMETHING MEANINGFUL
          </div>

          <h1 className="display text-4xl font-extrabold leading-[1.12] tracking-tight md:text-6xl">
            Your idea deserves a{" "}
            <span className="bg-gradient-to-r from-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
              clear blueprint.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-400 md:text-base">
            Share the essentials. We'll turn your goals, requirements and constraints into an organized project brief.
          </p>

          <div className="mt-7 flex justify-center gap-5 text-xs text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Layers3 size={14} />
              5 simple steps
            </span>

            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} />
              Structured requirements
            </span>
          </div>

        </section>

        <section className="rounded-3xl border border-white/10 bg-[#10101a]/95 p-5 shadow-[0_25px_100px_rgba(0,0,0,.45)] backdrop-blur md:p-9">

          <div className="mb-8">

            <div className="mb-3 flex justify-between text-[11px] font-bold tracking-[.15em] text-zinc-500">
              <span>STEP 0{step + 1} / 05</span>
              <span className="text-violet-300">
                {steps[step].toUpperCase()}
              </span>
            </div>

            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400 transition-all duration-500"
                style={{ width: `${(step + 1) * 20}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {steps.map((item, index) => (
                <div key={item} className="text-center">

                  <div
                    className={`mx-auto grid size-8 place-items-center rounded-full text-xs font-bold ${
                      index <= step
                        ? "bg-violet-500 text-white"
                        : "bg-white/[.06] text-zinc-600"
                    }`}
                  >
                    {index < step ? (
                      <Check size={15} />
                    ) : (
                      index + 1
                    )}
                  </div>

                  <span
                    className={`mt-2 hidden text-[11px] sm:block ${
                      index === step
                        ? "text-violet-200"
                        : "text-zinc-600"
                    }`}
                  >
                    {item}
                  </span>

                </div>
              ))}
            </div>

          </div>

          {step === 0 && (
            <div>

              <h2 className="display text-2xl font-bold">
                What are we building?
              </h2>

              <p className="mb-6 mt-2 text-sm text-zinc-500">
                Choose the service closest to your project idea.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {services.map(({ name, icon: Icon, desc }) => (
                  <button
                    type="button"
                    key={name}
                    onClick={() => update("service", name)}
                    className={option(form.service === name)}
                  >

                    <div className="mb-4 flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-xl bg-violet-500/10 text-violet-300">
                        <Icon size={21} />
                      </span>

                      {form.service === name && (
                        <Check className="text-violet-300" size={18} />
                      )}
                    </div>

                    <p className="font-semibold">{name}</p>
                    <p className="mt-1 text-xs text-zinc-500">{desc}</p>

                  </button>
                ))}
              </div>

            </div>
          )}

          {step === 1 && (
            <div>

              <h2 className="display text-2xl font-bold">
                Tell us about the idea.
              </h2>

              <p className="mb-6 mt-2 text-sm text-zinc-500">
                Describe the problem, intended users and what success should look like.
              </p>

              <textarea
                className={`${field} min-h-40 resize-y leading-6`}
                value={form.description}
                maxLength={3000}
                onChange={(e) => update("description", e.target.value)}
                placeholder="For example: We need a customer portal where users can create accounts, browse services, make payments and track requests..."
              />

              <div className="mt-2 text-right text-xs text-zinc-600">
                {form.description.length}/3000 · Minimum 20 characters
              </div>

              <h3 className="mb-3 mt-7 text-sm font-semibold">
                Potential features{" "}
                <span className="font-normal text-zinc-600">
                  (optional)
                </span>
              </h3>

              <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                {features.map((feature) => (
                  <button
                    type="button"
                    key={feature}
                    onClick={() => toggleFeature(feature)}
                    className={`rounded-xl border px-3 py-3 text-left text-xs transition ${
                      form.features.includes(feature)
                        ? "border-violet-400 bg-violet-500/10 text-violet-200"
                        : "border-white/10 text-zinc-400 hover:border-white/25"
                    }`}
                  >
                    <span className="mr-2">
                      {form.features.includes(feature) ? "✓" : "+"}
                    </span>
                    {feature}
                  </button>
                ))}
              </div>

            </div>
          )}

          {step === 2 && (
            <div>

              <h2 className="display text-2xl font-bold">
                Set your planning range.
              </h2>

              <p className="mb-7 mt-2 text-sm text-zinc-500">
                These are indicative preferences, not a quote or delivery commitment.
              </p>

              <label className="mb-3 block text-sm font-semibold">
                Estimated budget
              </label>

              <div className="grid gap-2 sm:grid-cols-2">
                {budgets.map((budget) => (
                  <button
                    type="button"
                    key={budget}
                    onClick={() => update("budget", budget)}
                    className={option(form.budget === budget)}
                  >
                    <span className="text-sm">{budget}</span>

                    {form.budget === budget && (
                      <Check
                        className="float-right text-violet-300"
                        size={16}
                      />
                    )}
                  </button>
                ))}
              </div>

              <label className="mb-3 mt-7 block text-sm font-semibold">
                Preferred timeline
              </label>

              <div className="grid grid-cols-2 gap-2">
                {timelines.map((timeline) => (
                  <button
                    type="button"
                    key={timeline}
                    onClick={() => update("timeline", timeline)}
                    className={option(form.timeline === timeline)}
                  >
                    <span className="text-sm">{timeline}</span>
                  </button>
                ))}
              </div>

            </div>
          )}

          {step === 3 && (
            <div>

              <h2 className="display text-2xl font-bold">
                How can we reach you?
              </h2>

              <p className="mb-7 mt-2 text-sm text-zinc-500">
                Add contact details for this project inquiry.
              </p>

              <div className="space-y-4">

                <label className="block text-sm">
                  Full name *

                  <input
                    className={`${field} mt-2`}
                    value={form.name}
                    maxLength={80}
                    autoComplete="name"
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your name"
                  />
                </label>

                <label className="block text-sm">
                  Email address *

                  <input
                    type="email"
                    className={`${field} mt-2`}
                    value={form.email}
                    maxLength={150}
                    autoComplete="email"
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>

                <label className="block text-sm">
                  Company{" "}
                  <span className="text-zinc-600">(optional)</span>

                  <input
                    className={`${field} mt-2`}
                    value={form.company}
                    maxLength={100}
                    autoComplete="organization"
                    onChange={(e) => update("company", e.target.value)}
                    placeholder="Company or organization"
                  />
                </label>

              </div>

            </div>
          )}

          {step === 4 && (
            <div>

              <div className="flex flex-wrap items-start justify-between gap-3">

                <div>
                  <h2 className="display text-2xl font-bold">
                    Review your project brief.
                  </h2>

                  <p className="mt-2 text-sm text-zinc-500">
                    Edit anything before submitting. The saved brief reflects this text.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={downloadBrief}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 hover:bg-white/5"
                >
                  <Download size={14} />
                  Download
                </button>

              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">

                <div className="rounded-xl border border-white/10 bg-white/[.025] p-4">
                  <p className="text-[10px] tracking-widest text-zinc-600">
                    SERVICE
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {form.service}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[.025] p-4">
                  <p className="text-[10px] tracking-widest text-zinc-600">
                    BUDGET / TIMELINE
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {form.budget} · {form.timeline}
                  </p>
                </div>

              </div>

              <textarea
                className={`${field} mt-4 min-h-64 resize-y font-mono text-xs leading-6`}
                maxLength={5000}
                value={brief || makeBrief()}
                onChange={(e) => setBrief(e.target.value)}
              />

              <p className="mt-2 text-xs text-zinc-600">
                Your requirements are submitted to the prototype API. Do not enter sensitive personal or confidential information.
              </p>

            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-300"
            >
              {error}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-white/[.07] pt-6">

            <button
              type="button"
              onClick={back}
              disabled={step === 0 || loading}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:bg-white/5 disabled:opacity-25"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={next}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold shadow-lg shadow-violet-950/40 transition hover:bg-violet-500"
              >
                Continue
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold transition hover:bg-violet-500 disabled:opacity-50"
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" size={16} />
                ) : (
                  <Send size={16} />
                )}

                {loading ? "Submitting..." : "Submit project brief"}
              </button>
            )}

          </div>

        </section>

        <footer className="mt-7 flex flex-wrap items-center justify-center gap-3 text-center text-[11px] text-zinc-600">
          <span>Project Discovery Assistant</span>
          <span>·</span>
          <span>Assessment prototype for Cynbit</span>
          <span>·</span>
          <a
            className="hover:text-violet-300"
            href="https://cynbit.in"
          >
            Cynbit website
          </a>
        </footer>

      </main>
    </div>
  );
}

export default App;
