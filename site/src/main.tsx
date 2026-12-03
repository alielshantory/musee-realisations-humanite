import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MotionConfig } from "motion/react";
import "./index.css";
import { LangProvider } from "./lib/i18n";
import { museum } from "./lib/data";
import Layout from "./components/Layout";
import Hub from "./routes/Hub";
import RoomPage from "./routes/Room";
import ExhibitPage from "./routes/Exhibit";
import NotFound from "./routes/NotFound";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Hub /> },
      { path: "/room/:roomId", element: <RoomPage /> },
      { path: "/exhibit/:exhibitId", element: <ExhibitPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* reducedMotion="user": every motion animation follows the OS setting */}
    <MotionConfig reducedMotion="user">
      <LangProvider initial={museum.default_lang}>
        <RouterProvider router={router} />
      </LangProvider>
    </MotionConfig>
  </StrictMode>,
);
