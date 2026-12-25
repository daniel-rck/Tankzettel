import { createBrowserRouter } from "react-router-dom";
import { App } from "../App.tsx";
import { ROUTES } from "./routes.ts";
import { NotFound } from "./routing/NotFound.tsx";
import { RouteError } from "./routing/RouteError.tsx";
import { RouteFallback } from "./routing/RouteFallback.tsx";

export const router = createBrowserRouter([
  {
    // The root layout route: the shell around every page (src/App.tsx).
    Component: App,
    ErrorBoundary: RouteError,
    HydrateFallback: RouteFallback,
    children: [
      {
        // Pathless boundary inside the shell: errors keep the nav visible.
        ErrorBoundary: RouteError,
        children: [
          {
            path: ROUTES.erfassen,
            lazy: async () => {
              const { ErfassenPage } = await import("../features/erfassen/ErfassenPage.tsx");
              return { Component: ErfassenPage };
            },
          },
          {
            path: ROUTES.belege,
            lazy: async () => {
              const { BelegePage } = await import("../features/belege/BelegePage.tsx");
              return { Component: BelegePage };
            },
          },
          {
            path: ROUTES.auswertung,
            lazy: async () => {
              const { AuswertungPage } = await import("../features/auswertung/AuswertungPage.tsx");
              return { Component: AuswertungPage };
            },
          },
          {
            path: ROUTES.einstellungen,
            lazy: async () => {
              const { EinstellungenPage } =
                await import("../features/einstellungen/EinstellungenPage.tsx");
              return { Component: EinstellungenPage };
            },
          },
          { path: "*", Component: NotFound },
        ],
      },
    ],
  },
]);
