import type { AnchorHTMLAttributes, ReactNode } from "react";

type TextLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  external?: boolean;
};

export function TextLink({
  children,
  external,
  className = "",
  ...props
}: TextLinkProps) {
  return (
    <a
      className={`underline underline-offset-2 text-blue-500 hover:text-blue-400 transition-colors ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
