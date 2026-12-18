import { cn } from "@/lib/cn";
import Image from "next/image";

/**
 * Section divider: the Rosers emblem on its own, centred, like the vignette
 * between chapters in a book. It sets the spacing between sections; the
 * sections around it carry no vertical padding of their own.
 */
export default function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex justify-center py-20 md:py-28", className)}>
      <Image
        src="/rosers_logo.svg"
        alt=""
        width={48}
        height={48}
        className="size-11 md:size-12"
      />
    </div>
  );
}
