import { Link as RouterLink } from "react-router";

type LinkProps = React.ComponentProps<"a"> & { href: string };

// Drop-in for the old `next/link` default import: keeps `href`, renders a plain
// <a> for external / target links and a client-side <Link> for internal paths.
export default function Link({ href, children, ...props }: LinkProps) {
  const external =
    /^(https?:|mailto:|tel:)/.test(href) || props.target === "_blank";

  if (external) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <RouterLink to={href} {...props}>
      {children}
    </RouterLink>
  );
}
