import { createBrowserRouter } from "react-router";
import AppLayout from "./AppLayout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardLayout from "./components/DashboardLayout";
import ImageGeneratorPage from "./pages/ImageGeneratorPage";
import VideoGeneratorPage from "./pages/VideoGeneratorPage";
import SubscriptionPage from "./pages/SubscriptionPage";
import SettingsPage from "./pages/SettingsPage";
import HelpPage from "./pages/HelpPage";
import LibraryPage from "./pages/LibraryPage";
import TransactionPage from "./pages/TransactionPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: LandingPage,
      },
      {
        path: "login",
        Component: LoginPage,
      },
      {
        path: "signup",
        Component: SignupPage,
      },
      {
        path: "dashboard",
        Component: DashboardLayout,
        children: [
          {
            path: "image",
            Component: ImageGeneratorPage,
          },
          {
            path: "video",
            Component: VideoGeneratorPage,
          },
          {
            path: "library",
            Component: LibraryPage,
          },
          {
            path: "subscription",
            Component: SubscriptionPage,
          },
          {
            path: "settings",
            Component: SettingsPage,
          },
          {
            path: "help",
            Component: HelpPage,
          },
          {
            path: "transaction",
            Component: TransactionPage,
          },
        ],
      },
    ],
  },
]);
