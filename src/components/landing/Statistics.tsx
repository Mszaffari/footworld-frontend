import {
  Trophy,
  Users,
  BarChart3,
  Wallet,
} from "lucide-react";

const stats = [
  {
    icon: Trophy,
    value: "120+",
    label: "Tournaments Hosted",
  },
  {
    icon: Users,
    value: "8,400+",
    label: "Registered Players",
  },
  {
    icon: BarChart3,
    value: "18,000+",
    label: "Matches Played",
  },
  {
    icon: Wallet,
    value: "₹42L+",
    label: "Prize Money",
  },
];

function Statistics() {
  return (
    <section
      id="stats"
      className="bg-[#101827] py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-20 text-center">
          <h2 className="text-4xl font-bold lg:text-5xl">
            Football By The Numbers
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Thousands of players, tournaments and matches managed through one platform.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-3xl border border-slate-700 bg-slate-900 p-10 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-green-500 hover:shadow-green-500/10"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                  <Icon className="h-8 w-8 text-green-500" />
                </div>

                <h3 className="text-5xl font-extrabold tracking-tight">
                  {stat.value}
                </h3>

                <p className="mt-4 text-base text-slate-400">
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