import React,{ StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import { RouterProvider, createBrowserRouter } from "react-router-dom";

import Root from "./components/Root/Root";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import About from "./components/About/About";
import AuthProvider from "./components/AuthProvider/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path:"/",
        element: <Home />,
      },
       {
        path:"/login",
        element: <Login/>,
      },
       {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/about",
        element:<ProtectedRoute>
          <About />
        </ProtectedRoute> ,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
   <AuthProvider>
        <RouterProvider router={router} />
   </AuthProvider>
  </React.StrictMode>
);