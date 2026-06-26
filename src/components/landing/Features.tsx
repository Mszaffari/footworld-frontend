import {
  Trophy,
  Users,
  CalendarDays,
  BarChart3,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Trophy,
    title: "Smart Tournament Engine",
    description:
      "Create league, knockout or custom tournaments with automatic fixture generation.",
  },
  {
    icon: Users,
    title: "Team & Player Management",
    description:
      "Manage clubs, players, coaches and registrations from one centralized dashboard.",
  },
  {
    icon: CalendarDays,
    title: "Fixtures & Scheduling",
    description:
      "Generate fixtures, assign venues and keep every match perfectly organized.",
  },
  {
    icon: Activity,
    title: "Live Match Center",
    description:
      "Update scores in real time with instant standings and match statistics.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Analyze team performance, goals, clean sheets and tournament insights.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Organizer Portal",
    description:
      "Approve registrations, verify teams and manage tournaments securely.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="bg-[#0B0F19] py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-20 text-center">

          <h2 className="text-4xl font-bold lg:text-5xl">
            Everything You Need To Run Football.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">
            FootWorld provides every tool required to organize, manage and
            grow professional football tournaments from one platform.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="group rounded-3xl border border-slate-700 bg-slate-900 p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-green-500 hover:shadow-green-500/10"
              >
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/10 transition group-hover:bg-green-500/20">
                  <Icon className="h-8 w-8 text-green-500" />
                </div>

                <h3 className="mb-4 text-2xl font-bold">
                  {feature.title}
                </h3>

                <p className="leading-7 text-slate-400">
                  {feature.description}
                </p>
              </Card>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Features;