import type { SchoolSettings } from "../lib/school-settings";
import { SchoolLogo } from "./SchoolLogo";

export function SiteFooter({ settings }: { settings: SchoolSettings }) {
  const { description, address, phone, email, tagline } = settings;
  const hasAddress = Boolean(address.trim());
  const contactNumber = phone.replace(/\s/g, "");
  const contactEmail = email.trim();
  const hasContact = Boolean(contactNumber || contactEmail);
  const columns =
    hasAddress && hasContact
      ? "lg:grid-cols-[1.25fr_1fr_1fr]"
      : hasAddress || hasContact
        ? "lg:grid-cols-[1.25fr_1fr]"
        : "";

  return (
    <footer className="bg-[#111827] text-white">
      <div
        className={`mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:py-20 ${columns}`}
      >
        <div>
          <SchoolLogo inverted />
          {description.trim() && (
            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300">
              {description}
            </p>
          )}
        </div>
        {hasAddress && (
          <div>
            <h2 className="mb-5 text-xs font-extrabold uppercase tracking-[.16em] text-brand-on-dark">
              Kampus
            </h2>
            <address className="text-sm leading-7 whitespace-pre-line text-slate-300 not-italic">
              {address}
            </address>
          </div>
        )}
        {hasContact && (
          <div>
            <h2 className="mb-5 text-xs font-extrabold uppercase tracking-[.16em] text-brand-on-dark">
              Kontak
            </h2>
            <div className="grid gap-3 text-sm text-slate-300">
              {contactNumber && (
                <a
                  href={`tel:${contactNumber}`}
                  className="hover:text-white focus-visible:underline"
                >
                  {phone}
                </a>
              )}
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="break-all hover:text-white focus-visible:underline"
                >
                  {contactEmail}
                </a>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between sm:px-8">
          <p>© 2026 SMK PU Negeri Bandung</p>
          {tagline.trim() && <p>{tagline}</p>}
        </div>
      </div>
    </footer>
  );
}
