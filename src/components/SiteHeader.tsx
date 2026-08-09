import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { brandName, navItems, tagline, type NavItem } from "@/data/site";

function isChildActive(childTo: string, pathname: string) {
  if (childTo === "/") return pathname === "/";
  return pathname === childTo || pathname.startsWith(`${childTo}/`);
}

function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const hasActiveChild = item.children?.some((c) =>
    isChildActive(c.to, location.pathname),
  );

  return (
    <div className="nav__dropdown" ref={ref}>
      <button
        type="button"
        className={`nav__link${hasActiveChild ? " is-active" : ""}`}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
      >
        {item.label}
        <ChevronDown
          className="chev"
          size={13}
          style={{ transform: open ? "rotate(180deg)" : "none" }}
        />
      </button>
      {open && (
        <div className="nav__panel" role="menu">
          {item.children?.map((child) => (
            <NavLink
              key={child.to}
              to={child.to}
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              {child.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const [openGroups, setOpenGroups] = useState<string[]>([]);

  const toggle = (label: string) =>
    setOpenGroups((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
    );

  return (
    <div className="mobile-menu__inner">
      {navItems.map((item) =>
        item.children ? (
          <div key={item.label}>
            <button type="button" onClick={() => toggle(item.label)}>
              {item.label}
              <ChevronDown
                size={16}
                style={{
                  transform: openGroups.includes(item.label)
                    ? "rotate(180deg)"
                    : "none",
                  transition: "transform .15s ease",
                }}
              />
            </button>
            {openGroups.includes(item.label) && (
              <div className="mobile-menu__children">
                {item.children.map((child) => (
                  <Link key={child.to} to={child.to} onClick={onNavigate}>
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Link key={item.to} to={item.to!} onClick={onNavigate}>
            {item.label}
          </Link>
        ),
      )}
      <Link to="/donate" className="nb-btn nb-btn--red nb-btn--sm nav__cta" onClick={onNavigate}>
        Donate
      </Link>
    </div>
  );
}

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="nb-container site-header__inner">
        <Link to="/" className="brand" aria-label={`${brandName} — home`}>
          <span className="brand__logo">
            <img src="/logo.svg" alt="" width={54} height={54} />
          </span>
          <span className="brand__text">
            <span className="brand__name">{brandName}</span>
            <span className="brand__tagline">— {tagline}</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {navItems.map((item) =>
            item.children ? (
              <NavDropdown key={item.label} item={item} />
            ) : (
              <NavLink
                key={item.to}
                to={item.to!}
                className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}
              >
                {item.label}
              </NavLink>
            ),
          )}
          <Link to="/donate" className="nb-btn nb-btn--red nb-btn--sm">
            Donate
          </Link>
        </nav>

        <button
          type="button"
          className="nav__burger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
        <MobileMenu onNavigate={() => setMobileOpen(false)} />
      </div>
    </header>
  );
}
