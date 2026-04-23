import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./routes/MainLayout";
import Home from "./components/pages/Home";
import Shop from "./components/pages/Shop";
import Categories from "./components/pages/Categories";
import Deals from "./components/pages/Deals";
import Cart from "./components/pages/Cart";
import Auth from "./components/auth/Auth";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import Error from "./components/pages/Error";
import Profile from "./components/pages/Profile";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/auth",
      element: <Auth />,
    },
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "shop",
          element: <Shop />,
        },
        {
          path: "categories",
          element: <Categories />,
        },
        {
          path: "deals",
          element: <Deals />,
        },
        {
          path: "cart",
          element: <Cart />,
        },
        {
          element: <ProtectedRoutes />,
          children: [
            {
              path: "/profile",
              element: <Profile />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
};

export default App;
