import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, Loader2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { newsletterSchema } from "@/lib/order-schema";
import { subscribeToNewsletter } from "@/lib/orders.functions";
import { cn } from "@/lib/utils";

export function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const subscribe = useServerFn(subscribeToNewsletter);
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: (value: string) => subscribe({ data: { email: value } }),
    onSuccess: (result) => {
      if (result.ok) {
        setDone(true);
        setEmail("");
      } else {
        setError(result.error);
      }
    },
    onError: () => setError("We could not add you just now. Please try again."),
  });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setDone(false);
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }
    mutation.mutate(parsed.data.email);
  };

  const dark = tone === "dark";

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-md">
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div
        className={cn(
          "flex items-stretch border-b transition-colors focus-within:border-gold",
          dark ? "border-ink-foreground/40" : "border-foreground/40",
        )}
      >
        <input
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          maxLength={255}
          aria-invalid={error !== null}
          aria-describedby={`${inputId}-status`}
          className={cn(
            "h-14 min-w-0 flex-1 bg-transparent text-base outline-hidden",
            dark ? "placeholder:text-ink-muted" : "placeholder:text-muted-foreground",
          )}
        />
        <button
          type="submit"
          disabled={mutation.isPending}
          className="eyebrow flex shrink-0 cursor-pointer items-center gap-2 pl-4 transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending && <Loader2 className="size-3.5 animate-spin" />}
          Subscribe
        </button>
      </div>
      <p
        id={`${inputId}-status`}
        role="status"
        aria-live="polite"
        className={cn(
          "mt-3 flex min-h-5 items-center gap-2 text-sm",
          error ? (dark ? "text-gold" : "text-destructive") : dark ? "text-ink-muted" : "text-muted-foreground",
        )}
      >
        {error}
        {done && (
          <>
            <Check className="size-4 text-gold" />
            You’re on the list. Thank you for subscribing.
          </>
        )}
      </p>
    </form>
  );
}
