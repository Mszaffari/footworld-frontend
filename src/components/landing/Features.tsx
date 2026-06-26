import { Trophy, Users, Calendar, BarChart3, ShieldCheck, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Trophy,
    title: "Tournament Builder",
    description:
      "Create knockout or league tournaments in minutes with automatic fixtures.",
  },
  {
    icon: Users,
    title: "Team Management",
    description:
      "Manage teams, players, registrations and approvals from one dashboard.",
  },
  {
    icon: Calendar,
    title: "Fixtures & Results",
    description:
      "Generate fixtures instantly and update live match results.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Track team performance, standings, goals and tournament insights.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Registration",
    description:
      "Secure registrations with organizer approval and player verification.",
  },
  {
    icon: Zap,
    title: "Live Experience",
    description:
      "Real-time scores, standings and tournament updates for everyone.",
  },
];

function Features() {
  return (
    <section className="bg-[#0B0F19] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">

        <h2 className="mb-4 text-center text-4xl font-bold">
          Everything you need to run football tournaments.
        </h2>

        <p className="mx-auto mb-16 max-w-2xl text-center text-slate-400">
          Built for tournament organizers, team owners and players.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="rounded-2xl border-slate-700 bg-slate-900 p-8 transition hover:border-green-500"
              >
                <Icon className="mb-6 h-10 w-10 text-green-500" />

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-slate-400">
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