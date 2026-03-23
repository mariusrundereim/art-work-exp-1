import type { Avatar as AvatarType } from '@/app/types/types';

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

type AvatarProps = {
  name: string;
  avatar?: AvatarType;
};

export default function Avatar({ name, avatar }: AvatarProps) {
  if (avatar?.url) {
    return (
      <img
        src={avatar.url}
        alt={avatar.alt || `${name} avatar`}
        className="h-24 w-24 rounded-full object-cover ring-4 ring-slate-100"
      />
    );
  }

  return (
    <div
      aria-label={`${name} avatar placeholder`}
      className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-900 text-2xl font-semibold text-white ring-4 ring-slate-100"
    >
      {getInitials(name) || 'U'}
    </div>
  );
}
