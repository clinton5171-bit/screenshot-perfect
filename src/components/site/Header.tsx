import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";

import { Logo } from "./Logo";
import { SearchDialog } from "./SearchDialog";

const primaryLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

const secondaryLinks = [
  { to: "/faq", label: "FAQs" },
  { to: "/track-order", label: "Track Order" },
] as const;

const iconButton =
  "relative flex h-11 w-11 cursor-pointer items-center justify-center text-foreground transition-colors hover:text-gold-deep focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function Header({ minimal = false }: { minimal?: boolean }) {
  const { priced, hydrated, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const count = hydrated ? priced.itemCount : 0;

  if (minimal) {
    return (
      <header className="border-b border-border bg-background">
        <div className="shell flex h-14 items-center justify-between md:h-16">
          <Link to="/" aria-label="Reylics home">
            <Logo />
          </Link>
          <Link to="/cart" className="eyebrow py-3 underline-offset-8 hover:underline">
            Back to bag
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="shell grid h-14 grid-cols-[1fr_auto_1fr] items-center md:h-16">
        <div className="flex items-center">
          <button
            type="button"
            className={`${iconButton} -ml-3 lg:hidden`}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <Menu className="size-5" strokeWidth={1.4} />
          </button>
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {primaryLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "after:scale-x-100" }}
                className="eyebrow relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link to="/" aria-label="Reylics home" className="justify-self-center">
          <Logo />
        </Link>

        <div className="flex items-center justify-end">
          <button
            type="button"
            className={iconButton}
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <Search className="size-5" strokeWidth={1.4} />
          </button>
          <button
            type="button"
            className={`${iconButton} -mr-3`}
            onClick={openCart}
            aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <ShoppingBag className="size-5" strokeWidth={1.4} />
            {count > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-1 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.625rem] font-semibold leading-none text-gold-foreground"
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="flex h-dvh w-[86%] max-w-sm flex-col gap-0 p-0">
          <div className="border-b border-border px-6 py-5">
            <SheetTitle asChild>
              <div>
                <Logo />
              </div>
            </SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-4">
            <ul>
              {primaryLinks.map((link) => (
                <li key={link.to} className="border-b border-border">
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    activeOptions={{ exact: link.to === "/" }}
                    activeProps={{ className: "text-gold-deep" }}
                    className="block py-4 font-serif text-3xl"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-1">
              {secondaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="eyebrow block py-3 text-muted-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="border-t border-border px-6 py-5 text-xs leading-relaxed text-muted-foreground">
            Free nationwide delivery · Complimentary perfume · Cash on delivery
          </p>
        </SheetContent>
      </Sheet>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
