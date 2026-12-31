import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "../layout/MainLayout";
import About from "../pages/About";
import Shop from "../pages/Shop";
import Home from "../pages/Home";
import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import { Auth } from "../context/AuthContext";
import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import ProductDetail from "../pages/ProductDetail";
const AppRoutes = () => {
  console.log("App Routes");

  let router = createBrowserRouter([
    {
      path: "/main",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "",
              element: <Home />,
            },
            {
              path: "about",
              element: <About />,
            },
            {
              path: "shop",
              element: <Shop />,
            },
            {
              path: "shop/:id",
              element: <ProductDetail />,
            },
          ],
        },
      ],
    },
    {
      path: "/",
      element: <PublicRoute />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <Login />,
            },
            {
              path: "register",
              element: <Register />,
            },
          ],
        },
      ],
    },
  ], {
      basename: "/Project",
    });
  return <RouterProvider router={router} />;
};

export default AppRoutes;
