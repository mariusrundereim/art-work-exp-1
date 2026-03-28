import { useEffect, useState } from "react";
import type { MediumType } from "@/app/types/medium";

export function useMediums() {
  const [mediums, setMediums] = useState<MediumType[]>([]);

  useEffect(() => {
    let alive = true;
    fetch("/data/medium-artwork-types.json")
      .then((r) => r.json())
      .then((d) => {
        if (alive) setMediums(d);
      })
      .catch(() => {
        if (alive) setMediums([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  return mediums;
}
