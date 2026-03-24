import type { HeaderAction } from "./types";
import HeaderLink from "./HeaderLink";
import HeaderLogoutButton from "./HeaderLogoutButton";

type HeaderDesktopProps = {
  actions: HeaderAction[];
};

export default function HeaderDesktop({ actions }: HeaderDesktopProps) {
  return (
    <nav
      className="hidden items-center gap-2 lg:flex "
      aria-label="Primary navigation"
    >
      {actions.map((action) =>
        action.href ? (
          <HeaderLink
            key={action.label}
            href={action.href}
            label={action.label}
            icon={action.icon}
          />
        ) : (
          <HeaderLogoutButton
            key={action.label}
            icon={action.icon}
            label={action.label}
            onClick={action.onClick ?? (() => undefined)}
          />
        ),
      )}
    </nav>
  );
}
