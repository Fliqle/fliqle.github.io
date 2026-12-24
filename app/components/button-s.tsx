import Link from "next/link";
import type { ComponentProps } from "react";

export function ButtonS({ className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`inline-flex h-[26px] items-center justify-center whitespace-nowrap rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800 md:h-[22px] ${className}`}
    />
  );
}
