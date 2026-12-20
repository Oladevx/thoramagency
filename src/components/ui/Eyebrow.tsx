import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  /** Removes the leading dot marker (use when paired with an icon or standalone). */
  plain?: boolean;
}

/** Sentence-case eyebrow label — no tracked-out mono capitals. */
export function Eyebrow({ children, className, plain }: EyebrowProps) {
  return (
    <p className={cn("type-eyebrow", plain && "type-eyebrow-plain", className)}>
      {children}
    </p>
  );
}
