import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

type HeaderLogoutButtonProps = {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  mobile?: boolean;
};

export default function HeaderLogoutButton({ icon, label, onClick, mobile = false }: HeaderLogoutButtonProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      className={cn(
        'min-h-10 rounded-md bg-slate-950 px-4 py-2 text-sm text-white hover:bg-slate-800',
        mobile && 'w-full justify-start px-4 py-3 text-base',
      )}
      fullWidth={mobile}
    >
      {icon}
      <span>{label}</span>
    </Button>
  );
}
