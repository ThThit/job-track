import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Columns3,
  LayoutGrid,
  MapPin,
  Mic,
  Palette,
  PlusCircle,
  StickyNote,
  Tag,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import CurrentYear from "@/components/current-year";

/* ----------------------------- board preview ----------------------------- */

type PreviewJob = { position: string; company: string; location: string; tags: string[] };

const PREVIEW_COLUMNS: {
  name: string;
  color: string;
  tint: string;
  icon: React.ReactNode;
  jobs: PreviewJob[];
}[] = [
  {
    name: "Wish List",
    color: "bg-slate-500",
    tint: "bg-slate-100",
    icon: <Calendar className="size-3.5" />,
    jobs: [
      { position: "Product Designer", company: "Northwind", location: "Remote", tags: ["Figma"] },
      { position: "UX Engineer", company: "Lumen Labs", location: "Berlin", tags: ["React"] },
    ],
  },
  {
    name: "Applied",
    color: "bg-blue-500",
    tint: "bg-blue-50",
    icon: <CheckCircle2 className="size-3.5" />,
    jobs: [
      { position: "Frontend Developer", company: "Acme Inc.", location: "Remote", tags: ["Next.js", "TS"] },
      { position: "Web Developer", company: "Bluebird", location: "London", tags: ["Vue"] },
    ],
  },
  {
    name: "Interviewing",
    color: "bg-amber-600",
    tint: "bg-amber-50",
    icon: <Mic className="size-3.5" />,
    jobs: [{ position: "Full-stack Engineer", company: "Orbit", location: "Singapore", tags: ["Node"] }],
  },
  {
    name: "Offer",
    color: "bg-green-600",
    tint: "bg-green-50",
    icon: <Award className="size-3.5" />,
    jobs: [{ position: "Senior React Dev", company: "Pinecone", location: "Remote", tags: ["High pay"] }],
  },
  {
    name: "Rejected",
    color: "bg-red-500",
    tint: "bg-red-50",
    icon: <XCircle className="size-3.5" />,
    jobs: [{ position: "Software Engineer", company: "Globex", location: "NYC", tags: ["Java"] }],
  },
];

function BoardPreview() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 shadow-primary/10 ring-slate-200">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <span className="size-3 rounded-full bg-red-400" />
        <span className="size-3 rounded-full bg-amber-400" />
        <span className="size-3 rounded-full bg-green-400" />
        <span className="ml-3 hidden rounded-md bg-white px-3 py-1 text-xs text-slate-400 ring-1 ring-slate-200 sm:block">
          jobtracker.app/dashboard
        </span>
      </div>

      <div className="p-4 md:p-5">
        <p className="mb-4 text-left text-lg font-bold text-slate-900">Job Hunt</p>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {PREVIEW_COLUMNS.map((col) => (
            <div key={col.name} className={cn("w-52 shrink-0 overflow-hidden rounded-xl ring-1 ring-black/5", col.tint)}>
              <div className={cn("flex items-center gap-2 px-2.5 py-2 text-white", col.color)}>
                <span className="flex size-6 items-center justify-center rounded-md bg-white/20">{col.icon}</span>
                <span className="text-xs font-semibold">{col.name}</span>
                <span className="rounded-full bg-white/25 px-1.5 text-[10px] font-semibold">{col.jobs.length}</span>
              </div>
              <div className="space-y-2 p-2">
                {col.jobs.map((job) => (
                  <div key={job.position} className="relative overflow-hidden rounded-lg bg-white p-2.5 pl-3.5 text-left shadow-sm ring-1 ring-black/5">
                    <span className={cn("absolute inset-y-0 left-0 w-1", col.color)} />
                    <div className="flex items-start gap-2">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] font-semibold text-slate-600">
                        {job.company[0]}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-900">{job.position}</p>
                        <p className="truncate text-[11px] text-slate-500">{job.company}</p>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500">
                      <MapPin className="size-3" />
                      {job.location}
                    </div>
                    <div className="mt-2 flex gap-1 border-t border-slate-100 pt-2">
                      {job.tags.map((tag) => (
                        <span key={tag} className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- content -------------------------------- */

const FEATURES = [
  {
    icon: LayoutGrid,
    title: "One board for your whole search",
    text: "Every application lives on a Kanban board, from wish list to offer. See where everything stands at a glance.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Palette,
    title: "Columns that fit your process",
    text: "Add, rename and color your own stages, like “Take-home” or “Final round”, so the board matches how you hunt.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: StickyNote,
    title: "Every detail in one place",
    text: "Salary, location, the posting link, tags and notes stay attached to each job. No more spreadsheets.",
    color: "bg-green-50 text-green-600",
  },
];

const STEPS = [
  { icon: PlusCircle, title: "Create your free account", text: "Sign up with your email. Your board is ready right away." },
  { icon: Tag, title: "Add the jobs you want", text: "Save each role with its company, salary, link and tags." },
  { icon: Columns3, title: "Move them forward", text: "Update each job as you apply, interview and land the offer." },
];

export default function Home() {
  return (
    <div className="-mx-5 flex flex-col bg-white">
      <main className="flex-1">
        {/* hero */}
        <section className="relative overflow-hidden">
          {/* background: soft glow + faint grid */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute top-[-10rem] left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(15_23_42/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_23_42/0.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)] bg-[size:48px_48px]" />
          </div>

          <div className="relative container mx-auto px-5 pt-20 pb-16 md:pt-28">
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary ring-1 ring-primary/15">
                <span className="size-1.5 rounded-full bg-primary" />
                Free job search tracker
              </span>
              <h1 className="mb-6 text-4xl leading-[1.1] font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
                Track every application.{" "}
                <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                  Land the offer.
                </span>
              </h1>
              <p className="mx-auto mb-10 max-w-xl text-lg text-slate-600">
                Capture, organize and follow up on your job search on one simple board, instead of scattered tabs and
                spreadsheets.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 gap-2 rounded-full px-7 text-base shadow-lg shadow-primary/25">
                  <Link href="/sign-up">
                    Start for free <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="ghost" className="h-12 rounded-full px-7 text-base text-slate-700">
                  <Link href="/sign-in">I already have an account</Link>
                </Button>
              </div>
              <p className="mt-5 text-sm text-slate-500">Free forever · No credit card required</p>
            </div>

            <div className="mx-auto mt-16 max-w-6xl">
              <BoardPreview />
            </div>
          </div>
        </section>

        {/* features */}
        <section className="border-t border-slate-100 bg-slate-50/60 py-24">
          <div className="container mx-auto px-5">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Everything you need, nothing you don&apos;t
              </h2>
              <p className="text-lg text-slate-600">A focused tool built for one job: getting you hired.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, text, color }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200/70 transition-shadow hover:shadow-md"
                >
                  <div className={cn("mb-5 inline-flex size-12 items-center justify-center rounded-xl", color)}>
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">{title}</h3>
                  <p className="leading-relaxed text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* how it works */}
        <section className="py-24">
          <div className="container mx-auto px-5">
            <h2 className="mb-14 text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Up and running in a minute
            </h2>
            <ol className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="text-center">
                  <div className="relative mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                    <Icon className="size-6" />
                    <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-white text-xs font-bold text-primary ring-2 ring-primary">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">{title}</h3>
                  <p className="text-slate-600">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* final call to action */}
        <section className="px-5 pb-24">
          <div className="relative container mx-auto overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground md:py-20">
            <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-white/10 blur-2xl" />
            <div aria-hidden className="absolute -bottom-24 -left-24 size-72 rounded-full bg-violet-400/20 blur-2xl" />
            <h2 className="relative mb-4 text-3xl font-bold tracking-tight md:text-4xl">Your next job starts here</h2>
            <p className="relative mx-auto mb-8 max-w-lg text-lg text-white/80">
              Set up your board in seconds and never lose track of an application again.
            </p>
            <Button asChild size="lg" variant="secondary" className="relative h-12 gap-2 rounded-full px-7 text-base text-primary">
              <Link href="/sign-up">
                Start for free <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-5 text-sm text-slate-500 sm:flex-row">
          <p>© <CurrentYear /> JobTracker</p>
          <p>Built to help you get hired.</p>
        </div>
      </footer>
    </div>
  );
}
