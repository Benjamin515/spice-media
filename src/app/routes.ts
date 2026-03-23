import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Landing } from "./pages/Landing";
import { Work } from "./pages/Work";
import { StoryPage } from "./pages/StoryPage";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Services } from "./pages/Services";
import { Pricing } from "./pages/Pricing";
import { Blog } from "./pages/Blog";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: "work", Component: Work },
      { path: "story/:slug", Component: StoryPage },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "services", Component: Services },
      { path: "pricing", Component: Pricing },
      { path: "blog", Component: Blog },
      { path: "*", Component: NotFound },
    ],
  },
]);
