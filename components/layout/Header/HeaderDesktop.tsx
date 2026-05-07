// HeaderDesktop.tsx
import type { HeaderAction } from "./types";
import HeaderNavItem from "./HeaderNavItem";

export default function HeaderDesktop({
  actions,
}: {
  actions: HeaderAction[];
}) {
  return (
    <nav
      className="hidden items-center gap-2 lg:flex"
      aria-label="Primary navigation"
    >
      {actions.map((action) => (
        <HeaderNavItem key={action.label} action={action} />
      ))}
    </nav>
  );
}
