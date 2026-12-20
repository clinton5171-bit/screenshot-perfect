import { siteConfig } from "@/lib/site-config";

export function AnnouncementBar() {
  const { enabled, messages } = siteConfig.announcement;
  if (!enabled || messages.length === 0) return null;

  return (
    <div className="bg-ink text-ink-foreground">
      <p className="shell flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 py-2 text-center text-[0.625rem] font-medium uppercase tracking-[0.2em] sm:text-[0.6875rem]">
        {messages.map((message, index) => (
          <span key={message} className="flex items-center gap-3">
            {index > 0 && <span aria-hidden="true" className="hidden h-3 w-px bg-gold sm:block" />}
            {message}
          </span>
        ))}
      </p>
    </div>
  );
}
