import { Instagram, Twitter, Link as LinkIcon } from "lucide-react";

export function SocialLinks({ socials }) {
  if (!socials?.length) return null;

  return (
    <div className="flex gap-3">
      {socials.map((s) => (
        <a
          key={s.type}
          href={s.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border p-2 text-muted-foreground hover:text-brand hover:border-brand transition"
        >
          {s.type === "instagram" && <Instagram size={18} />}
          {s.type === "twitter" && <Twitter size={18} />}
          {s.type === "link" && <LinkIcon size={18} />}
        </a>
      ))}
    </div>
  );
}
