import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { META_PIXEL_ID, trackMetaEvent } from "@/lib/meta-pixel";

export function MetaPixel() {
  const { pathname, search } = useLocation();
  const previousPage = useRef<string | null>(null);

  useEffect(() => {
    const page = pathname + search;
    if (!META_PIXEL_ID || previousPage.current === page) return;

    previousPage.current = page;
    trackMetaEvent("PageView");
  }, [pathname, search]);

  return null;
}
