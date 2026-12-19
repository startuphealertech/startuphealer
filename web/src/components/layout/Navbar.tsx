"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, site, type NavItem } from "@/data/site";
import { useAuth } from "@/components/AuthProvider";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import { openLogin } from "@/components/auth/LoginModal";
import Icon from "@/components/site/Icon";

const slug = (name: string) => name.toLowerCase().replace(/\W+/g, "-");

// Desktop dropdown: opens on hover, or on click / Enter / Space of the chevron (keyboard + touch). Escape closes.
function Dropdown({ item, active, pathname }: { item: NavItem; active: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const timer = useRef<number>(undefined);
  // Mouse users open the menu by hovering, so a mouse click on the trigger keeps it open instead of
  // toggling it shut again; keyboard and touch clicks still toggle.
  const pointer = useRef("");
  const toggle = () => {
    if (pointer.current === "mouse") {
      pointer.current = "";
      show();
      return;
    }
    if (open) setOpen(false);
    else show();
  };
  const id = `dd-${slug(item.name)}`;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>(".dd-btn")?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <li
      ref={ref}
      className={`dd${open ? " open" : ""}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <div className="dd-row">
        {item.href ? (
          <Link className={`nv-link${active ? " on" : ""}`} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
            {item.name}
          </Link>
        ) : (
          <button type="button" className={`nv-link${active ? " on" : ""}`} style={{ border: 0, background: "none" }} onPointerDown={(e) => (pointer.current = e.pointerType)} onClick={toggle}>
            {item.name}
          </button>
        )}
        <button
          className="dd-btn"
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`Open ${item.name} menu`}
          onPointerDown={(e) => (pointer.current = e.pointerType)}
          onClick={toggle}
        >
          <Icon name="chevron" size={14} />
        </button>
      </div>
      <div className={`dd-menu${item.heading ? "" : " sm"}`} id={id} role="menu">
        {item.heading && <p className="dd-h">{item.heading}</p>}
        {item.children!.map((c) => (
          <Link key={c.href} role="menuitem" href={c.href} onClick={() => setOpen(false)}>
            <span className="mi">
              <Icon name={c.icon} />
            </span>
            <span>
              <b>{c.name}</b>
              <small>{c.desc}</small>
            </span>
          </Link>
        ))}
        {item.href && item.allLabel && (
          <Link className="dd-all" role="menuitem" href={item.href} onClick={() => setOpen(false)}>
            {item.allLabel} <Icon name="arrow" size={15} />
          </Link>
        )}
      </div>
    </li>
  );
}

const Logo = ({ onClick, size = "lg" }: { onClick?: () => void; size?: "lg" | "sm" }) => (
  <Link className="logo" href="/" onClick={onClick} aria-label={`${site.name} home`}>
    <Image src="/images/logo.jpeg" alt="StartupHealer logo" width={size === "lg" ? 84 : 73} height={size === "lg" ? 44 : 38} priority={size === "lg"} />
    <span className="word">{site.name}</span>
  </Link>
);

// Header of the approved design: fixed translucent white bar (shadow once scrolled), logo, links with
// dropdowns, Login + "Book a Free Consultation". Below 1120px the links move into the slide-in drawer.
export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [drawer, setDrawer] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);

  // Close the drawer on navigation (render-time state adjustment, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setDrawer(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawer) return;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  const isActive = (item: NavItem) =>
    item.href === "/"
      ? pathname === "/"
      : [item.href, ...(item.match ?? []), ...(item.children?.map((c) => c.href.split("#")[0]) ?? [])].some((p) => p && pathname.startsWith(p));

  // Logo → top of the Home page (also when already on it).
  const toTop = () => {
    if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = async () => {
    setDrawer(false);
    await logout();
    router.push("/");
  };

  const login = () => {
    setDrawer(false);
    openLogin();
  };

  return (
    <>
      <header className={`hd${scrolled ? " scrolled" : ""}`}>
        <nav className="hd-in" aria-label="Main">
          <div className="hd-l">
            <button className="burger" type="button" aria-label="Open menu" aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(true)}>
              <span />
              <span />
              <span />
            </button>
            <Logo onClick={toTop} />
          </div>
          <ul className="nv">
            {mainNav.map((item) => {
              const active = isActive(item);
              if (item.children) return <Dropdown key={item.name} item={item} active={active} pathname={pathname} />;
              return (
                <li key={item.name}>
                  <Link className={`nv-link${active ? " on" : ""}`} href={item.href!} aria-current={pathname === item.href ? "page" : undefined}>
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className={`hd-r${user ? " signed" : ""}${user?.role === "admin" ? " admin" : ""}`}>
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link className="hd-login hd-ic" href="/admin" aria-label="Admin panel" title="Admin panel">
                    <Icon name="grid" />
                  </Link>
                )}
                <Link className="hd-login" href="/profile" aria-label={`Profile — ${user.firstName}`} title={`Profile — ${user.firstName}`}>
                  <Icon name="user" />
                  <span>{user.firstName}</span>
                </Link>
                <button className="hd-login hd-ic" type="button" onClick={handleLogout} aria-label="Logout" title="Logout">
                  <Icon name="lock" />
                </button>
              </>
            ) : (
              <button className="hd-login" type="button" onClick={login} aria-label="Login">
                <Icon name="user" />
                <span>Login</span>
              </button>
            )}
            <ConsultationButton className="btn btn-p hd-cta" />
          </div>
        </nav>
      </header>

      <div className={`dr-scrim${drawer ? " open" : ""}`} onClick={() => setDrawer(false)} aria-hidden />
      <aside ref={drawerRef} className={`drawer${drawer ? " open" : ""}`} id="drawer" aria-label="Menu" aria-hidden={!drawer} inert={!drawer}>
        <div className="dr-top">
          <Logo onClick={toTop} size="sm" />
          <button className="dr-x" type="button" aria-label="Close menu" onClick={() => setDrawer(false)}>
            <Icon name="close" size={22} />
          </button>
        </div>
        <ul className="dr-list">
          {mainNav.map((item) => {
            const active = isActive(item);
            if (!item.children) {
              return (
                <li key={item.name}>
                  <Link className={`dr-item${active ? " on" : ""}`} href={item.href!} aria-current={pathname === item.href ? "page" : undefined}>
                    {item.name}
                  </Link>
                </li>
              );
            }
            const isOpen = expanded === item.name;
            const subId = `m-${slug(item.name)}`;
            return (
              <li key={item.name}>
                <button
                  className={`dr-item dr-tog${active ? " on" : ""}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={subId}
                  onClick={() => setExpanded(isOpen ? null : item.name)}
                >
                  {item.name} <Icon name="chevron" size={16} />
                </button>
                <ul className={`dr-sub${isOpen ? " open" : ""}`} id={subId}>
                  {item.href && (
                    <li>
                      <Link className="strong" href={item.href}>
                        All {item.name}
                      </Link>
                    </li>
                  )}
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} onClick={() => setDrawer(false)}>
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="dr-cta">
          {user ? (
            <>
              {user.role === "admin" && (
                <Link className="btn btn-s block" href="/admin">
                  <Icon name="grid" /> Admin Panel
                </Link>
              )}
              <Link className="btn btn-s block" href="/profile">
                <Icon name="user" /> View Profile
              </Link>
              <button className="btn btn-s block" type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button className="btn btn-s block" type="button" onClick={login}>
              <Icon name="user" /> Login
            </button>
          )}
          <ConsultationButton className="btn btn-p block" onClick={() => setDrawer(false)} />
        </div>
      </aside>
    </>
  );
}
