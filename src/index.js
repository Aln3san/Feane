import * as React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import ScrollToTop from "react-scroll-to-top";
import App from "./App";
import AllOurfood from "./OurFood/AllOurfood";
import AllAbout from "./About/AllAbout";
import AllBooktable from "./BookTable/AllBooktable";
import { CartProvider } from "react-use-cart";
import AllMenu from "./Menu/AllMenu";
import AllCart from "./Cart/AllCart";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/ourfood",
    element: <AllOurfood />,
  },
  {
    path: "/about",
    element: <AllAbout />,
  },
  {
    path: "/booktable",
    element: <AllBooktable />,
  },
  {
    path: "/menu",
    element: <AllMenu />,
  },
  {
    path: "/cart",
    element: <AllCart />,
  },
]);

createRoot(document.getElementById("root")).render(
  <CartProvider>
    <RouterProvider router={router} />
    <ScrollToTop smooth viewBox="0 0 384 512" svgPath="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2 160 448c0 17.7 14.3 32 32 32s32-14.3 32-32l0-306.7L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
  </CartProvider>
);