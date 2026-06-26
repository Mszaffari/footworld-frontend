import { Trophy, Users, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: Trophy,
    title: "Create Tournament",
    description:
      "Create knockout or league tournaments in minutes with fixtures and venues.",
  },
  {
    icon: Users,
    title: "Register Teams",
    description:
      "Teams join, organizers approve registrations and build the competition.",
  },
  {
    icon: BarChart3,
    title: "Track Everything",
    description:
      "Live scores, standings, statistics and analytics update automatically.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[#0B0F19] py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <h2 className="text-4xl font-bold">
            How It Works
          </h2>

          <p className="mt-4 text-slate-400">
            Everything needed to manage a football tournament.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-700 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-green-500"
              >

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-600/10">
                  <Icon className="h-7 w-7 text-green-500" />
                </div>

                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-500">
                  Step {index + 1}
                </p>

                <h3 className="mb-4 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="text-slate-400">
                  {step.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;