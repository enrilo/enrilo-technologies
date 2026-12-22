import Eyebrow from "@/components/Eyebrow";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "How We Work",
  description:
    "How Enrilo Technologies runs a project in four steps: understand your work, design the fit, build, migrate and train, then support it for the long run.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <section className="bg-paper" id="process">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-14 flex flex-col gap-4">
          <Eyebrow>How We Work</Eyebrow>
          <h1 className="max-w-[22ch] text-[clamp(1.85rem,3.2vw,2.55rem)] text-ink">
            Four steps from the first call to daily use.
          </h1>
        </div>
        <div>
          <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0">
            {[
              {
                n: "01",
                t: "Understand the work",
                d: "We sit down with your team and map how work actually moves today: the steps, the people involved, and where time gets lost along the way.",
              },
              {
                n: "02",
                t: "Design the fit",
                d: "Whether it's configuring AcadTracker or scoping a custom build, we shape the software around your existing process, roles, and stages.",
              },
              {
                n: "03",
                t: "Build, migrate, and train",
                d: "We build in short cycles, migrate your existing data across, and train every team on the workflow they'll rely on day to day.",
              },
              {
                n: "04",
                t: "Support for the long run",
                d: "Ongoing maintenance and improvements, with a direct line to the people who actually built it, never a ticket lottery.",
              },
            ].map((s) => (
              <li key={s.n} className="grid grid-cols-[3rem_1fr] gap-5 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brass/15 font-serif font-semibold text-[1.02rem] text-brassdark">
                  {s.n}
                </span>
                <div>
                  <h2 className="font-serif text-[1.16rem] text-ink">
                    {s.t}
                  </h2>
                  <p className="mt-1.5 max-w-[62ch] text-[1.1rem] text-ink2">
                    {s.d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
