import { lazy, Suspense, startTransition, StrictMode, useCallback, useEffect, useMemo, useState } from "react";
import { createRootRoute, createRoute, createRouter, Outlet, redirect, RouterProvider, useLocation, useNavigate } from "@tanstack/react-router";
import { createGripChannel } from "./motion/ui";
import { preloadAllProjectsMedia, PROJECTS, SITE_OWNER } from "./data/projects";
import {
  applyRouteTarget,
  registerRouteSync,
  selectProjectIndex,
  type RouteTarget,
} from "./state/navigation";
import { isFeatureOff, showFpsHud, useWarmupReady } from "./state/quality";
import { FpsOverlay, HomeOverlay } from "./components/HomeOverlay";
import { Loader } from "./components/Loader";
import { ProjectPage } from "./components/ProjectPage";
import { AboutPage } from "./components/AboutPage";
import { NotFoundPage } from "./components/NotFoundPage";

const LazyScene = lazy(() => import("./scene/Scene"));

function parsePathname(pathname: string): RouteTarget | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return { kind: "home" };
  if (path === "/about") return { kind: "about" };
  const slug = /^\/work\/([^/]+)$/.exec(path)?.[1];
  const index = PROJECTS.findIndex((p) => p.id === slug);
  return index < 0 ? null : { kind: "project", index };
}

function getPageTitle(target: RouteTarget): string {
  if (target.kind === "home") return `${SITE_OWNER} - Interactive 3D Experiences`;
  return `${target.kind === "about" ? "About" : PROJECTS[target.index].title} - ${SITE_OWNER}`;
}

function ExperienceShell() {
  const ready = useWarmupReady();
  useEffect(() => {
    if (ready) preloadAllProjectsMedia();
  }, [ready]);

  const [mountScene, setMountScene] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => startTransition(() => setMountScene(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  const [stage, setStage] = useState<"loader" | "handover" | "scene">("loader");
  const revealed = stage !== "loader";
  const [sceneUiReady, setSceneUiReady] = useState(false);
  const onSceneRevealed = useCallback(() => setSceneUiReady(true), []);
  const grip = useMemo(createGripChannel, []);
  const showHomeUi = sceneUiReady && stage !== "loader";

  const navigate = useNavigate();
  const pathname = useLocation({ select: (l) => l.pathname });
  const target = useMemo(() => parsePathname(pathname), [pathname]);

  // Seed initial project index if landing directly on /work/$slug
  useState(() => {
    if (target?.kind === "project") selectProjectIndex(target.index);
  });

  useEffect(() => {
    return registerRouteSync((next) => {
      if (next.kind === "project") {
        navigate({ to: "/work/$slug", params: { slug: PROJECTS[next.index].id }, search: true as any });
      } else {
        navigate({ to: next.kind === "about" ? "/about" : "/", search: true as any });
      }
    });
  }, [navigate]);

  useEffect(() => {
    if (showHomeUi && target !== null && (target.kind !== "about" || ready)) {
      applyRouteTarget(target);
    }
  }, [showHomeUi, target, ready]);

  useEffect(() => {
    if (target !== null) document.title = getPageTitle(target);
  }, [target]);

  return (
    <div style={{ colorScheme: "dark", display: "contents" }}>
      <div className="font-readout text-ink absolute inset-0 overflow-hidden">
        {mountScene && !isFeatureOff("scene") && (
          <Suspense fallback={null}>
            <LazyScene grip={grip} revealed={revealed} onRevealed={onSceneRevealed} />
          </Suspense>
        )}
        {showHomeUi && <HomeOverlay ProjectPageComp={ProjectPage} AboutPageComp={AboutPage} />}
        {stage !== "scene" && (
          <Loader
            grip={grip}
            ready={ready}
            onEnter={() => setStage("handover")}
            onEntered={() => setStage("scene")}
          />
        )}
      </div>
    </div>
  );
}

function RootLayout() {
  return (
    <>
      <Outlet />
      {showFpsHud && <FpsOverlay />}
    </>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
});

const siteRoute = createRoute({
  id: "site",
  getParentRoute: () => rootRoute,
  component: ExperienceShell,
});

const indexRoute = createRoute({
  path: "/",
  getParentRoute: () => siteRoute,
});

const workRoute = createRoute({
  path: "/work/$slug",
  getParentRoute: () => siteRoute,
  beforeLoad: ({ params }) => {
    if (!PROJECTS.some((p) => p.id === params.slug)) {
      throw redirect({ to: "/", search: true as any });
    }
  },
});

const aboutRoute = createRoute({
  path: "/about",
  getParentRoute: () => siteRoute,
});

const contactRoute = createRoute({
  path: "/contact",
  getParentRoute: () => rootRoute,
  beforeLoad: () => {
    throw redirect({ to: "/about", search: true as any });
  },
});

const routeTree = rootRoute.addChildren([
  siteRoute.addChildren([indexRoute, workRoute, aboutRoute]),
  contactRoute,
]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
  scrollRestoration: false,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
}
