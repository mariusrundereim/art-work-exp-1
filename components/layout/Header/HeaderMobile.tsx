import type { HeaderAction } from './types';
import HeaderLink from './HeaderLink';
import HeaderLogoutButton from './HeaderLogoutButton';

type HeaderMobileProps = {
  actions: HeaderAction[];
  isMenuOpen: boolean;
  onClose: () => void;
};

export default function HeaderMobile({ actions, isMenuOpen, onClose }: HeaderMobileProps) {
  if (!isMenuOpen) {
    return null;
  }

  return (
    <div className="border-t border-slate-200 bg-white lg:hidden" id="mobile-menu">
      <nav className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
        {actions.map((action) =>
          action.href ? (
            <HeaderLink
              key={action.label}
              href={action.href}
              label={action.label}
              icon={action.icon}
              mobile
              onNavigate={onClose}
            />
          ) : (
            <HeaderLogoutButton
              key={action.label}
              icon={action.icon}
              label={action.label}
              onClick={() => {
                onClose();
                action.onClick?.();
              }}
              mobile
            />
          ),
        )}
      </nav>
    </div>
  );
}
