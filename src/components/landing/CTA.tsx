import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

function CTA() {
  return (
    <section className="bg-[#101827] py-28 text-white">
      <div className="mx-auto max-w-5xl px-6">

        <div className="rounded-3xl border border-slate-700 bg-gradient-to-r from-green-600 to-emerald-500 p-16 text-center shadow-2xl">

          <h2 className="text-5xl font-bold">
            Ready to Run Your Next Tournament?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-green-50">
            Organize football tournaments, manage teams, generate fixtures
            and track every match from one platform.
          </p>

          <div className="mt-10 flex justify-center gap-4">

            <Button
              size="lg"
              variant="secondary"
            >
              Get Started
            </Button>

            <Button
              size="lg"
              className="bg-black text-white hover:bg-slate-900"
            >
              View Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;