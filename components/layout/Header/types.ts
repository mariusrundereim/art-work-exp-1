import type { ReactNode } from 'react';

export type HeaderAction = {
  label: string;
  href?: string;
  icon: ReactNode;
  onClick?: () => void;
  mobileOnly?: boolean;
};
