import Link from "next/link";
import type { ReactNode } from "react";

interface ProjectsReturnLinkProps {
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

export default function ProjectsReturnLink({
  className,
  children,
  ...rest
}: ProjectsReturnLinkProps) {
  return (
    <Link href="/#projects" className={className} {...rest}>
      {children}
    </Link>
  );
}