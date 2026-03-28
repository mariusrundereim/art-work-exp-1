import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getStoredAuth } from "@/lib/storage/auth-storage";
import type { StoredAuth } from "@/app/types/types";

export function useAuthGuard(): StoredAuth | null {
  const router = useRouter();
  const [auth, setAuth] = useState<StoredAuth | null>(null);

  useEffect(() => {
    const stored = getStoredAuth();
    if (!stored?.accessToken) {
      router.replace("/login");
    } else {
      setAuth(stored);
    }
  }, [router]);

  return auth;
}
