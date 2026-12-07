import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { normalizePath } from "./seo/site";

const RouterContext = createContext({ path: "/", navigate: () => {} });

export function RouterProvider({ initialPath, children }) {
  const [path, setPath] = useState(() =>
    normalizePath(initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/"))
  );

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to) => {
    const next = normalizePath(to);
    if (next !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, "", next);
    }
    setPath(next);
    window.scrollTo({ top: 0 });
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

/** Crawlable <a href> that navigates in-app on a plain left click. */
export function Link({ to, children, onNavigate, ...rest }) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      onClick={(event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        event.preventDefault();
        onNavigate?.();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
