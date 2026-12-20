import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatNaira, searchProducts } from "@/lib/catalog";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const results = searchProducts(trimmed).slice(0, 5);

  const close = () => {
    onOpenChange(false);
    setQuery("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    close();
    void navigate({ to: "/shop", search: trimmed ? { q: trimmed } : {} });
  };

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())}>
      <DialogContent className="top-0 max-w-none translate-y-0 gap-0 rounded-none border-x-0 border-t-0 p-0 sm:top-[12%] sm:max-w-xl sm:rounded-none sm:border">
        <DialogTitle className="sr-only">Search Reylics</DialogTitle>
        <DialogDescription className="sr-only">Search watches by name or detail</DialogDescription>
        <form onSubmit={onSubmit} role="search" className="flex items-center gap-3 border-b border-border px-5 pr-14">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search watches"
            aria-label="Search watches"
            maxLength={80}
            className="h-16 w-full bg-transparent text-base outline-hidden placeholder:text-muted-foreground"
          />
        </form>
        <div className="max-h-[60dvh] overflow-y-auto px-5 py-4">
          {results.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No watches match “{trimmed}”. Try a different word.
            </p>
          ) : (
            <>
              <p className="eyebrow pb-2 text-muted-foreground">
                {trimmed ? "Results" : "In the collection"}
              </p>
              <ul className="divide-y divide-border">
                {results.map((product) => {
                  const image = product.images[0];
                  return (
                    <li key={product.id}>
                      <Link
                        to="/product/$slug"
                        params={{ slug: product.slug }}
                        onClick={close}
                        className="group flex items-center gap-4 py-3"
                      >
                        {image && (
                          <img
                            src={image.src}
                            alt=""
                            width={64}
                            height={64}
                            className="size-16 shrink-0 bg-card object-cover"
                          />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-lg leading-snug group-hover:text-gold-deep">
                            {product.name}
                          </span>
                          <span className="text-sm text-muted-foreground tabular-nums">
                            {formatNaira(product.price)}
                          </span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
