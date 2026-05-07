import {
  LogIn,
  LogOut,
  Plus,
  UserRound,
  UserRoundPlus,
  Image,
} from "lucide-react";
import type { HeaderAction } from "./types";

export function getGuestActions(): HeaderAction[] {
  return [
    { label: "Login", href: "/login", icon: LogIn },
    { label: "Register", href: "/register", icon: UserRoundPlus },
  ];
}

export function getLoggedInActions(onLogout: () => void): HeaderAction[] {
  return [
    { label: "Explore", href: "/artworks", icon: Image },
    { label: "Add Artwork", href: "/artworks/create", icon: Plus },
    { label: "Profile", href: "/profile", icon: UserRound },
    { label: "Logout", onClick: onLogout, icon: LogOut },
  ];
}
