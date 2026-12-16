import { createBrowserRouter } from "react-router-dom";
import AdminLayout from "../layout/AdminLayout";
import AdminComp from "../pages/admin/AdminComp";
import Products from "../pages/admin/Products";
import AddProduct from "../pages/admin/AddProduct";
import CreateSubAdmin from "../pages/admin/CreateSubAdmin";
import Orders from "../pages/admin/Orders";
import Shipping from "../pages/admin/Shipping";
import Payments from "../pages/admin/Payments";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminLoginLayot from "../layout/AdminLoginLayot";
import ProtectedRoute from "./ProtectedRoute";


export const element = createBrowserRouter([
  {
    path: "/dashboard",
    element:  (
      <ProtectedRoute>
       <AdminLayout/> 
       
     </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <AdminComp />,
      },
    ],
  },

  {
    path: "/",
    element: <AdminLoginLayot />,
    children: [
      {
        index: true,
        element: <AdminLogin />,
      },
    ],
  },

  {
    path: "/product",
    element: <ProtectedRoute>
       <AdminLayout/> 
       
     </ProtectedRoute>,
    children: [
      {
        index: true,
        element: <Products />,
      },
    ],
  },

  {
    path: "/addproduct",
    element: <ProtectedRoute>
       <AdminLayout/> 
       
     </ProtectedRoute>,
    children: [
      {
        index: true,
        element: <AddProduct />,
      },
    ],
  },

  {
    path: "/Createsbuadmin",
    element: <ProtectedRoute>
       <AdminLayout /> 

    </ProtectedRoute>
   ,
    children: [
      {
        index: true,
        element: <CreateSubAdmin />,
      },
    ],
  },

  {
    path: "/orders",
    element: <ProtectedRoute>
       <AdminLayout/> 
       
     </ProtectedRoute>,
    children: [
      {
        index: true,
        element: <Orders />,
      },
    ],
  },

  {
    path: "/shipping",
    element:<ProtectedRoute>
       <AdminLayout/> 
       
     </ProtectedRoute>,
    children: [
      {
        index: true,
        element: <Shipping />,
      },
    ],
  },

  {
    path: "/payment",
    element: <ProtectedRoute>
       <AdminLayout/> 
       
     </ProtectedRoute>,
    children: [
      {
        index: true,
        element: <Payments />,
      },
    ],
  },
]);
