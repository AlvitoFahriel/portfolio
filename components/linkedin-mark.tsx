import * as React from "react";

type LinkedInMarkProps = {
  className?: string;
  size?: number;
  title?: string;
};

export function LinkedInMark({ className, size = 18, title }: LinkedInMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "presentation"}
    >
      {title ? <title>{title}</title> : null}
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm-2 6.5h4v11h-4V10Zm7 0h3.8v1.5h.05c.53-.98 1.83-2.02 3.77-2.02 4.04 0 4.78 2.66 4.78 6.12V21h-4v-5.1c0-1.22-.02-2.8-1.7-2.8-1.71 0-1.97 1.34-1.97 2.7V21h-4V10Z" />
    </svg>
  );
}
