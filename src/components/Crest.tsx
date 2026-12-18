import { cn } from "@/lib/cn";
import Image from "next/image";

/** The Rosers R crest from the graphic profile. */
export default function Crest({
  variant = "gold",
  className,
  priority,
}: {
  variant?: "gold" | "black";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={variant === "gold" ? "/rosers_logo.svg" : "/rosers_black.svg"}
      alt=""
      width={180}
      height={180}
      priority={priority}
      unoptimized
      className={cn("size-12", className)}
    />
  );
}
