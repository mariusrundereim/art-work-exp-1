"use client";

import type { HeaderAction } from "./types";
import {
  LogIn,
  LogOut,
  Plus,
  UserRound,
  UserRoundPlus,
  Image,
} from "lucide-react";

export function getGuestActions(): HeaderAction[] {
  return [
    {
      label: "Login",
      href: "/login",
      icon: <LogIn className="size-4" aria-hidden="true" />,
    },
    {
      label: "Register",
      href: "/register",
      icon: <UserRoundPlus className="size-4" aria-hidden="true" />,
    },
  ];
}

export function getLoggedInActions(onLogout: () => void): HeaderAction[] {
  return [
    {
      label: "Explore",
      href: "/artworks",
      icon: <Image className="size-4" aria-hidden="true" />,
    },
    {
      label: "Add Artwork",
      href: "/artworks/create",
      icon: <Plus className="size-4" aria-hidden="true" />,
    },
    {
      label: "Profile",
      href: "/profile",
      icon: <UserRound className="size-4" aria-hidden="true" />,
    },
    {
      label: "Logout",
      onClick: onLogout,
      icon: <LogOut className="size-4" aria-hidden="true" />,
    },
  ];
}
