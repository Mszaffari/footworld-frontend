import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center bg-[#0B0F19] text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-16 px-6 py-16 lg:flex-row lg:py-20">

        {/* Left Section */}

        <div className="flex-1">

          <Badge className="mb-6 bg-green-600 px-4 py-1 text-sm font-semibold hover:bg-green-700">
            FOOTWORLD
          </Badge>

          <h1 className="mb-6 text-5xl font-extrabold leading-tight lg:text-7xl">
            Where Local Football
            <span className="mt-2 block text-green-500">
              Comes Alive.
            </span>
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-8 text-slate-300">
            Organize tournaments, manage teams, track every match and
            bring local football to the global stage.
          </p>

          <div className="flex flex-wrap gap-4">

            <Link to="/register">
              <Button size="lg">
                Get Started
              </Button>
            </Link>

            <Link to="/login">
              <Button
                size="lg"
                variant="outline"
              >
                Sign In
              </Button>
            </Link>

          </div>

        </div>

        {/* Right Section */}

        <div className="flex flex-1 justify-center">

          <Card className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-green-500">

            <Badge className="mb-5 bg-yellow-500 text-black">
              Registration Open
            </Badge>

            <h2 className="mb-2 text-3xl font-bold">
              Davanagere Champions League
            </h2>

            <p className="mb-8 text-slate-400">
              Season 2026
            </p>

            <div className="space-y-5">

              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-300">
                  Teams
                </span>

                <span className="font-semibold">
                  16
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-300">
                  Registered
                </span>

                <span className="font-semibold">
                  12
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-300">
                  Prize Pool
                </span>

                <span className="font-semibold text-green-500">
                  ₹25,000
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-300">
                  Venue
                </span>

                <span className="font-semibold">
                  Davanagere
                </span>
              </div>

            </div>

            <Button className="mt-8 w-full">
              View Tournament
            </Button>

          </Card>

        </div>

      </div>
    </section>
  );
}

export default Hero;