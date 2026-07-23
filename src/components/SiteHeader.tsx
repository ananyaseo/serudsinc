import { Link } from "@tanstack/react-router";
import { ChevronDown, Phone, Mail } from "lucide-react";
import logo from "@/assets/seruds/logo.png";
import orphanageImg from "@/assets/seruds/orphan-600.jpg";
import educationImg from "@/assets/seruds/sponsor-child.jpg";
import womenImg from "@/assets/seruds/women-tailoring.jpg";
import oldAgeImg from "@/assets/seruds/old-age.jpg";
import childrenImg from "@/assets/seruds/children-hero.jpg";
import foodImg from "@/assets/seruds/charity-food-elder.jpg";
import elderImg from "@/assets/seruds/old-age-elder.jpg";
import aboutImg from "@/assets/seruds/ngo-for-elders.jpg";
import storyImg from "@/assets/seruds/bhargav.jpg";

type MegaItem = {
  to: string;
  label: string;
  desc: string;
  img: string;
};

const homeItems: MegaItem[] = [
  { to: "/", label: "Home", desc: "Welcome to SERUDS Inc. — transforming lives in Kurnool, India.", img: aboutImg },
  { to: "/about", label: "About Us", desc: "Our mission, legal status, and the people behind SERUDS.", img: elderImg },
];

const causeItems: MegaItem[] = [
  { to: "/old-age-home", label: "Old Age Home", desc: "Shelter, meals, and dignity for destitute elderly women.", img: oldAgeImg },
  { to: "/donate-for-children", label: "Donate for Children", desc: "Support orphans, education, and daycare programs.", img: childrenImg },
  { to: "/charity-for-food", label: "Charity for Food", desc: "Sponsor monthly groceries and cooked meals for elders.", img: foodImg },
  { to: "/donate-elders-india", label: "Donate From USA for Elders", desc: "Tax-deductible giving from the USA to elders in India.", img: elderImg },
  { to: "/creche", label: "Creche Program", desc: "Safe daycare for children of daily-wage workers.", img: childrenImg },
  { to: "/groceries", label: "Monthly Groceries", desc: "One month of groceries delivered to a destitute elder.", img: foodImg },
];

function MegaPanel({ items, columns = 2 }: { items: MegaItem[]; columns?: 2 | 3 }) {
  const width = columns === 3 ? "w-[720px]" : "w-[520px]";
  const grid = columns === 3 ? "grid-cols-3" : "grid-cols-2";
  return (
    <div
      className={`invisible absolute left-1/2 top-full z-50 ${width} -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100`}
    >
      <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-2xl ring-1 ring-border/50">
        <div className={`grid ${grid} gap-1 p-3`}>
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group/item flex gap-3 rounded-xl p-3 transition hover:bg-cream"
            >
              <img
                src={item.img}
                alt=""
                className="h-16 w-16 flex-none rounded-lg object-cover"
                loading="lazy"
              />
              <div className="min-w-0">
                <div className="font-display text-sm font-semibold text-forest-deep group-hover/item:text-gold-deep">
                  {item.label}
                </div>
                <div className="mt-0.5 line-clamp-2 text-xs leading-snug text-muted-foreground">
                  {item.desc}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function SingleMega({ item }: { item: MegaItem }) {
  return (
    <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
      <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-2xl ring-1 ring-border/50">
        <Link to={item.to} className="block">
          <img src={item.img} alt="" className="h-36 w-full object-cover" loading="lazy" />
          <div className="p-4">
            <div className="font-display text-base font-semibold text-forest-deep">{item.label}</div>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{item.desc}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const orphanage: MegaItem = { to: "/orphanage", label: "Orphanage", desc: "Joy Home shelter, food, and schooling for abandoned children.", img: orphanageImg };
  const education: MegaItem = { to: "/sponsor-education", label: "Sponsor Education", desc: "Books, uniforms, fees, and mentoring — $360 gives a year.", img: educationImg };
  const women: MegaItem = { to: "/women-empowerment", label: "Women Empowerment", desc: "Sewing machines and tailoring training for rural women.", img: womenImg };
  const stories: MegaItem = { to: "/", label: "Stories", desc: "Meet the children and elders whose lives your gifts changed.", img: storyImg };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      {/* Top utility bar */}
      <div className="bg-forest-deep text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-6 py-2 text-sm sm:justify-start">
          <a href="tel:+13477174569" className="inline-flex items-center gap-2 hover:text-gold">
            <Phone size={14} /> +1-347-717-4569
          </a>
          <a href="mailto:seruds.inc@gmail.com" className="inline-flex items-center gap-2 hover:text-gold">
            <Mail size={14} /> seruds.inc@gmail.com
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="SERUDS Inc logo" className="h-12 w-12 object-contain" width={48} height={48} />
          <div className="hidden leading-tight sm:block">
            <div className="font-display text-base font-semibold text-forest-deep">SERUDS Inc</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">501(c)(3) Charity</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-forest-deep md:flex">
          {/* Home mega */}
          <div className="group relative">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-gold-deep focus:outline-none">
              Home
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </Link>
            <MegaPanel items={homeItems} columns={2} />
          </div>

          {/* Orphanage */}
          <div className="group relative">
            <Link to="/orphanage" className="inline-flex items-center gap-1 hover:text-gold-deep focus:outline-none">
              Orphanage
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </Link>
            <SingleMega item={orphanage} />
          </div>

          {/* Sponsor Education */}
          <div className="group relative">
            <Link to="/sponsor-education" className="inline-flex items-center gap-1 hover:text-gold-deep focus:outline-none">
              Sponsor Education
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </Link>
            <SingleMega item={education} />
          </div>

          {/* Women Empowerment */}
          <div className="group relative">
            <Link to="/women-empowerment" className="inline-flex items-center gap-1 hover:text-gold-deep focus:outline-none">
              Women Empowerment
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </Link>
            <SingleMega item={women} />
          </div>

          {/* Causes mega */}
          <div className="group relative">
            <button type="button" className="inline-flex items-center gap-1 hover:text-gold-deep focus:outline-none" aria-haspopup="true">
              Causes
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
            <MegaPanel items={[...causeItems, stories]} columns={3} />
          </div>

          <Link to="/contact" className="hover:text-gold-deep">Contact</Link>
        </nav>

        <Link
          to="/donate"
          className="inline-flex items-center rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-deep shadow-sm transition hover:bg-gold-deep hover:text-primary-foreground"
        >
          Donate
        </Link>
      </div>
    </header>
  );
}
