import { cn } from "@/lib/utils";
import { Button } from "./button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  actionText?: string;
  actionHref?: string;
}

export function SectionHeader({
  title,
  description,
  actionText,
  actionHref,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6",
        className
      )}
      {...props}
    >
      <div className="max-w-2xl">
        <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">{title}</h2>
        {description && (
          <p className="mt-2 text-sm text-slate-500 font-medium">{description}</p>
        )}
      </div>
      {actionText && actionHref && (
        <Link href={actionHref} className="text-xs font-bold text-indigo-600 hover:underline">
          {actionText} &rarr;
        </Link>
      )}
    </div>
  );
}
