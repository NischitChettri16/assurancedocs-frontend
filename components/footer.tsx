import Link from "next/link";

export default function Footer() {
return ( <footer className="border-t bg-slate-950 text-white">

  <div className="mx-auto max-w-7xl px-6 py-16">

    <div className="grid gap-12 lg:grid-cols-4">

      <div>

        <h3 className="text-2xl font-bold">
          AssuranceDocs AI
        </h3>

        <p className="mt-4 text-slate-400">
          AI-powered certificate verification
          platform helping HR teams detect
          fraud and validate credentials.
        </p>

      </div>

      <div>

        <h4 className="mb-4 font-semibold">
          Product
        </h4>

        <ul className="space-y-3 text-slate-400">

          <li>
            <Link href="#">
              Features
            </Link>
          </li>

          <li>
            <Link href="#">
              Pricing
            </Link>
          </li>

          <li>
            <Link href="#">
              API
            </Link>
          </li>

          <li>
            <Link href="#">
              Integrations
            </Link>
          </li>

        </ul>

      </div>

      <div>

        <h4 className="mb-4 font-semibold">
          Company
        </h4>

        <ul className="space-y-3 text-slate-400">

          <li>
            <Link href="#">
              About
            </Link>
          </li>

          <li>
            <Link href="#">
              Contact
            </Link>
          </li>

          <li>
            <Link href="#">
              Careers
            </Link>
          </li>

          <li>
            <Link href="#">
              Blog
            </Link>
          </li>

        </ul>

      </div>

      <div>

        <h4 className="mb-4 font-semibold">
          Legal
        </h4>

        <ul className="space-y-3 text-slate-400">

          <li>
            <Link href="#">
              Privacy Policy
            </Link>
          </li>

          <li>
            <Link href="#">
              Terms of Service
            </Link>
          </li>

          <li>
            <Link href="#">
              Security
            </Link>
          </li>

        </ul>

      </div>

    </div>

    <div className="mt-12 border-t border-slate-800 pt-8 text-center text-slate-500">

      © {new Date().getFullYear()} AssuranceDocs AI.
      All rights reserved.

    </div>

  </div>

</footer>


);
}
