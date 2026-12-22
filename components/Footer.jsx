import Image from "next/image";
import Link from "next/link";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";

const COMPANY_LINKEDIN_URL = "https://www.linkedin.com/company/enrilo-technologies";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-shell flex-col flex-wrap items-center justify-between gap-5 px-5 py-10 text-[0.98rem] sm:flex-row sm:px-8 sm:py-9">
        <div className="flex items-center gap-3 text-center opacity-75 sm:text-left">
          <Image src="/enrilo-icon-transparent.svg" alt="Enrilo Technologies" width={24} height={24} className="h-6 w-6 object-contain" />
          <span>
            {/* © {new Date().getFullYear()} Enrilo Technologies LLP. All rights
            reserved. */}
            © {new Date().getFullYear()} Enrilo Technologies. All rights
            reserved.
          </span>
        </div>
        <ul className="m-0 flex list-none flex-wrap justify-center gap-x-6 gap-y-2 p-0">
          <li>
            <Link href="/privacy" className="text-paper no-underline hover:text-brass">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/terms-of-service" className="text-paper no-underline hover:text-brass">
              Terms of Service
            </Link>
          </li>
          {/* <li>
            <a href={COMPANY_LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-paper no-underline hover:text-brass">
              LinkedIn
            </a>
          </li> */}
          <li>
            <CookiePreferencesButton />
          </li>
        </ul>
      </div>
    </footer>
  );
}
