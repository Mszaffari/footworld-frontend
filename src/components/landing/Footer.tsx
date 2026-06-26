import { Link } from "react-router-dom";

const productLinks = [
  "Tournaments",
  "Teams",
  "Fixtures",
  "Analytics",
];

const companyLinks = [
  "About",
  "Contact",
  "Privacy",
  "Terms",
];

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#0B0F19] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">

        {/* Brand */}

        <div>
          <h2 className="text-3xl font-bold">
            FootWorld
          </h2>

          <p className="mt-4 text-slate-400 leading-7">
            Bringing local football to the global stage through technology.
          </p>
        </div>

        {/* Product */}

        <div>
          <h3 className="mb-5 text-xl font-semibold">
            Product
          </h3>

          <ul className="space-y-3 text-slate-400">

            {productLinks.map((item) => (
              <li key={item}>
                <Link
                  to="/"
                  className="transition hover:text-green-500"
                >
                  {item}
                </Link>
              </li>
            ))}

          </ul>
        </div>

        {/* Company */}

        <div>
          <h3 className="mb-5 text-xl font-semibold">
            Company
          </h3>

          <ul className="space-y-3 text-slate-400">

            {companyLinks.map((item) => (
              <li key={item}>
                <Link
                  to="/"
                  className="transition hover:text-green-500"
                >
                  {item}
                </Link>
              </li>
            ))}

          </ul>
        </div>

      </div>

      <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © 2026 FootWorld. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;