import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

function RegisterForm() {
  return (
    <>
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold">
          Create Account
        </h2>

        <p className="mt-2 text-slate-400">
          Join FootWorld and start organizing tournaments.
        </p>
      </div>

      <form className="space-y-5">

        <input
          placeholder="Full Name"
          className="h-12 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 outline-none transition focus:border-green-500"
        />

        <input
          type="email"
          placeholder="Email"
          className="h-12 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 outline-none transition focus:border-green-500"
        />

        <input
          type="password"
          placeholder="Password"
          className="h-12 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 outline-none transition focus:border-green-500"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="h-12 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 outline-none transition focus:border-green-500"
        />

        <Button
          type="submit"
          className="h-12 w-full"
        >
          Create Account
        </Button>

        <div className="text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-green-500 hover:underline"
          >
            Sign In
          </Link>
        </div>

      </form>
    </>
  );
}

export default RegisterForm;