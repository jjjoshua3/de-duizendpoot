import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { practice } from "@/lib/content";
import { InstallCard } from "@/components/install-card";

const links = [
  { to: "/begeleiding", label: "Begeleiding" },
  { to: "/financieel", label: "Financiën" },
  { to: "/mentorschap", label: "Mentorschap" },
  { to: "/werkwijze", label: "Werkwijze" },
  { to: "/downloads", label: "Downloads" },
  { to: "/extra-geld-aanvragen", label: "Extra geld" },
] as const;

export function MillipedeMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true">
      <path d="M8 22c6-8 10-8 16 0s10 8 16 0 10-8 16 0" fill="none" stroke="#005a5f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="10" cy="20" r="3.2" fill="#00bed2" />
      <circle cx="26" cy="16" r="2.4" fill="#005a5f" />
      <circle cx="42" cy="22" r="2.4" fill="#005a5f" />
      <circle cx="56" cy="18" r="2.2" fill="#00909f" />
      <path d="M12 24v7M20 18v8M28 22v8M36 16v8M46 24v7M54 18v7" fill="none" stroke="#005a5f" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#inhoud"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:bg-cream focus:px-4 focus:py-2"
      >
        Ga naar de inhoud
      </a>
      <div className="border-b border-line bg-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 text-xs text-mute">
          <p>Voorbeeldsite. Een formulier blijft op dit apparaat en bereikt het kantoor niet.</p>
          <p className="hidden sm:block">Haulerwijk · Friesland, Groningen, Drenthe</p>
        </div>
      </div>
      <div className="h-1 bg-signal" />
      <header className="sticky top-0 z-40 border-b border-line bg-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-14 place-items-center">
              <MillipedeMark className="h-8 w-14" />
            </span>
            <span>
              <span className="block font-display text-lg leading-none">De Duizendpoot</span>
              <span className="text-xs text-mute">Haulerwijk</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Hoofdmenu">
            {links.map((link) => {
              const active = pathname === link.to || pathname.startsWith(`${link.to}/`);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={active ? "text-sm font-medium text-ink" : "text-sm text-mute hover:text-ink"}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="rounded-full bg-moss px-4 py-2 text-sm font-medium text-cream"
            >
              Kennismaking
            </Link>
          </nav>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav className="border-t border-line px-4 py-3 lg:hidden" aria-label="Mobiel menu">
            <ul className="grid gap-1">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="block rounded-2xl px-3 py-3 text-base hover:bg-sand"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="mt-2 block rounded-full bg-moss px-3 py-3 text-center text-cream"
                  onClick={() => setOpen(false)}
                >
                  Kennismaking
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>
      <main id="inhoud">{children}</main>
      <InstallCard />
      <footer className="bg-moss text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-14 place-items-center rounded-md bg-cream">
                <MillipedeMark className="h-7 w-12" />
              </span>
              <p className="font-display text-2xl">De Duizendpoot</p>
            </div>
            <p className="mt-4 max-w-sm text-sm text-sand">
              Veelzijdige, persoonsgerichte ondersteuning voor jong en oud. Specialisatie: autisme spectrum.
              Werkgebied: {practice.region}.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs tracking-wide text-sand uppercase">Praktijk</p>
            <p className="mt-3 text-sm">
              {practice.person}
              <br />
              h.o.d.n. De Duizendpoot
              <br />
              {practice.street}
              <br />
              {practice.postcode} {practice.place}
              <br />
              KvK {practice.kvk}
            </p>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs tracking-wide text-sand uppercase">Pagina’s</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <li><Link to="/over" className="hover:text-sand">Over de praktijk</Link></li>
              <li><Link to="/levensgebieden" className="hover:text-sand">Vijf levensgebieden</Link></li>
              <li><Link to="/gemeenten" className="hover:text-sand">Gemeenten</Link></li>
              <li><Link to="/budgetcoaching" className="hover:text-sand">Budgetcoaching</Link></li>
              <li><Link to="/bewindvoering" className="hover:text-sand">Bewindvoering</Link></li>
              <li><Link to="/klachten" className="hover:text-sand">Klacht</Link></li>
              <li><Link to="/contact" className="hover:text-sand">Contact</Link></li>
              <li><Link to="/extra-geld-aanvragen" className="hover:text-sand">Extra geld</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-sand/40 px-4 py-4 text-center text-xs text-sand">
          © 2027 De Duizendpoot · Kiwa {practice.kiwa} · CBM · SKJ
        </div>
      </footer>
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  lede,
  image,
  alt,
}: {
  kicker: string;
  title: string;
  lede: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
      <div>
        <p className="text-sm font-medium text-copper">{kicker}</p>
        <h1 className="mt-2 text-4xl text-moss md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-mute">{lede}</p>
      </div>
      <figure className="relative">
        <img src={image} alt={alt} className="aspect-video w-full rounded-3xl object-cover" />
        <figcaption className="mt-2 text-xs text-mute">Sfeerbeeld, geen portret van een cliënt.</figcaption>
      </figure>
    </section>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <aside className="rounded-3xl border border-line bg-sand px-5 py-4 text-sm leading-relaxed text-ink">
      {children}
    </aside>
  );
}
