import { createBrowserRouter } from "react-router-dom"
import About from "~/pages/About"
import MainLayout from "~/layout/MainLayout"
import AdminLayout from "~/admin/layouts/AdminLayout"
import Menu from "~/pages/Menu"
import Home from "~/pages/Home"
import Cart from "~/pages/Cart/Cart"
import Reservation from "~/pages/Reservation"
import Login from "~/pages/Login/Login"
import Dashboard from "~/admin/pages/Dashboard"
import ProtectedRoute from "~/admin/components/ProtectedRoute"
import User from "~/admin/pages/User"
import SidebarMenu from "~/admin/pages/Menu"
import Forbidden from "~/pages/errors/Forbidden"

const routes = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'menu/:category',
                element: <Menu />
            },
            {
                path: 'menu/:category/:product',
                element: <Menu />
            },
            {
                path: 'about',
                element: <About />
            },
            {
                path: 'cart',
                element: <Cart />
            },
            {
                path: 'book-table',
                element: <Reservation />
            },
        ]
    },
    {
        path: 'login',
        element: <Login />
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                path: 'dashboard',
                element: <AdminLayout />,
                children: [
                    {
                        index: true,
                        element: <Dashboard />
                    },
                    {
                        path: '403',
                        element: <Forbidden />
                    },
                    {
                        path: 'user',
                        element: <User />
                    },
                    {
                        path: 'menu',
                        element: <SidebarMenu />
                    },
                    // {
                    //     path: 'products',
                    //     element: <Products />
                    // },
                    // {
                    //     path: 'products/add',
                    //     element: <ProductAdd />
                    // }
                ]
            }]
    }
])

export default routes