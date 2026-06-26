import CountUp from "react-countup";
import { Trophy, Users, BarChart3, Wallet } from "lucide-react";

const stats = [
  {
    icon: Trophy,
    value: 120,
    suffix: "+",
    label: "Tournaments",
  },
  {
    icon: Users,
    value: 8400,
    suffix: "+",
    label: "Players",
  },
  {
    icon: BarChart3,
    value: 18000,
    suffix: "+",
    label: "Matches",
  },
  {
    icon: Wallet,
    value: 42,
    prefix: "₹",
    suffix: "L+",
    label: "Prize Money",
  },
];

function Statistics() {
  return (
    <section
      id="stats"
      className="bg-[#101827] py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold">
            Growing Football Communities
          </h2>

          <p className="mt-4 text-slate-400">
            Every tournament contributes to the growth of local football.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-green-500"
              >
                <Icon className="mx-auto mb-5 h-10 w-10 text-green-500" />

                <h3 className="text-5xl font-bold">
                    {stat.prefix ?? ""}
                    {stat.value}
                    {stat.suffix}
                </h3>

                <p className="mt-3 text-slate-400">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Statistics;