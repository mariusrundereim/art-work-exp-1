import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

type HeaderLinkProps = {
  href: string;
  label: string;
  icon: React.ReactNode;
  mobile?: boolean;
  onNavigate?: () => void;
};

export default function HeaderLink({ href, label, icon, mobile = false, onNavigate }: HeaderLinkProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        'inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400',
        mobile && 'w-full justify-start px-4 py-3 text-base',
      )}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
