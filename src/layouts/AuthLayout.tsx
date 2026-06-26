import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <main className="min-h-screen bg-[#0B0F19] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl">

        {/* Left Side */}

        <section className="hidden flex-1 items-center justify-center lg:flex">

          <div className="max-w-lg">

            <h1 className="text-6xl font-bold leading-tight">
              Welcome to
              <span className="block text-green-500">
                FootWorld
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              Manage tournaments, teams, fixtures, live scores and analytics
              from one professional platform.
            </p>

          </div>

        </section>

        {/* Right Side */}

        <section className="flex flex-1 items-center justify-center px-6">

          <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-10 shadow-2xl">

            <Outlet />

          </div>

        </section>

      </div>
    </main>
  );
}

export default AuthLayout;