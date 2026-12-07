import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./Protectedroutes";
import DashboardLayout from "../layout/DashboardLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Workspace from "../pages/Workspace";
import Tasks from "../pages/Tasks";
import Schedule from "../pages/Schedule";
import Chat from "../pages/Chat";

function AppRoutes() {
    return (
        <Routes>
            {/* Public pages: anyone can see them */}
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected pages: only logged-in users can see them */}
            <Route element={<ProtectedRoute />}>
                {/* All these pages share the sidebar and the header */}
                <Route element={<DashboardLayout />}>
                    <Route path="/home" element={<Home />} />
                    <Route path="/workspace" element={<Workspace />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/schedule" element={<Schedule />} />
                    <Route path="/chat" element={<Chat />} />
                </Route>
            </Route>
        </Routes>
    );
}

export default AppRoutes;
