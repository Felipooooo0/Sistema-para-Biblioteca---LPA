import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function VitrineThemeScope({ children }) {
  const { pathname } = useLocation();
  const isCrudRoute = pathname.startsWith("/admin");

  useEffect(() => {
    const root = document.documentElement;
    if (isCrudRoute) {
      root.classList.remove("vitrine-theme");
    } else {
      root.classList.add("vitrine-theme");
    }
    return () => root.classList.remove("vitrine-theme");
  }, [isCrudRoute]);

  return children;
}