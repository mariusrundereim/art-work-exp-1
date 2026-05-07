import type { HeaderAction } from "./types";
import HeaderNavItem from "./HeaderNavItem";

type HeaderMobileProps = {
  actions: HeaderAction[];
  isMenuOpen: boolean;
  onClose: () => void;
};

export default function HeaderMobile({
  actions,
  isMenuOpen,
  onClose,
}: HeaderMobileProps) {
  if (!isMenuOpen) return null;

  return (
    <div
      className="border-t border-slate-200 bg-white lg:hidden"
      id="mobile-menu"
    >
      <nav
        className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6"
        aria-label="Mobile navigation"
      >
        {actions.map((action) => (
          <HeaderNavItem
            key={action.label}
            action={action}
            mobile
            onAction={onClose}
          />
        ))}
      </nav>
    </div>
  );
}
