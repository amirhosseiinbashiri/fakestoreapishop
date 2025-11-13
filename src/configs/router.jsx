// dep
import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";

// components
import Layout from "../components/Layout";

const Home = lazy(() => import("../features/home/Home"));
const Login = lazy(() => import("../features/login/Login"));
const SingleProduct = lazy(() => import("../features/singleProduct/SingleProduct")); 
const About = lazy(() => import("../features/about/About")); 
const Wishlist = lazy(()=>import("../features/wishlist/Wishlist")); 
const Cart = lazy(()=>import("../features/cart/Cart"));
const Pannel = lazy(()=>import("../features/pannel/Pannel"));
const SingleCategory = lazy(()=>import("../features/singleCategory/singleCategory"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product/:id",
        element: <SingleProduct />
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "wishlist",
        element: <Wishlist />
      },
      {
        path: "cart",
        element: <Cart />
      },
      {
        path: "pannel",
        element: <Pannel />
      },
      {
        path: "category/:category",
        element: <SingleCategory />
      }
    ],
  },
]);

export default router