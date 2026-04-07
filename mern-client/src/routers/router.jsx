import React from 'react';
import {
    createBrowserRouter,
} from "react-router-dom";
import App from "../App";

import Shop from "../shop/Shop";
import About from "../components/About";
import Home from "../home/home";
import Blog from "../components/Blog";
import Sell from '../components/Sell';
import SingleBook from '../shop/SingleBook';
import DashboardLayout from '../dashboard/DashboardLayout';
import Dashboard from '../dashboard/Dashboard';
import UploadBook from '../dashboard/UploadBook';
import ManageBook from '../dashboard/ManageBook';
import EditBook from '../dashboard/EditBook';
import Signup from '../components/Signup';
import Login from '../components/Login';
import PrivateRoute from '../PrivateRoute/PrivateRoute';
import Logout from '../components/Logout';

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Home /> },
            { path: "shop", element: <Shop /> },
            { path: "about", element: <About /> },
            { path: "blog", element: <Blog /> },
            { path: "sell", element: <Sell /> },
            {
                path: "book/:id",
                element: <SingleBook />,
                loader: ({ params }) =>
                    fetch(`http://localhost:5000/book/${params.id}`)
            },
            { path: "signup", element: <Signup /> },
            { path: "login", element: <Login /> },
            { path: "logout", element: <Logout /> },

            // ✅ Dashboard nested routes
            {
                path: "dashboard",
                element: <DashboardLayout />,
                children: [
                    { index: true, element: <Dashboard /> },
                    { path: "upload", element: <UploadBook /> },
                    { path: "manage", element: <ManageBook /> },
                    { path: "edit-books/:id", element: <EditBook /> },
                    { path: "signup", element: <Signup /> }
                ]
            }
        ]
    }
]);

export default router;
