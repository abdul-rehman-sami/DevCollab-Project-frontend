import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./Protectedroutes";
import DashboardLayout from "../layout/DashboardLayout";
import Login from "../pages/Login";
// Sign up is turned off: only existing users can log in.
// import Register from "../pages/Register";
import Home from "../pages/Home";
import Workspace from "../pages/Workspace";
import Tasks from "../pages/workspace/Tasks";
import Schedule from "../pages/Schedule";
import Chat from "../pages/Chat";
import Members from "../pages/Members";

function AppRoutes() {
    return (
        <Routes>
            {/* Public pages: anyone can see them */}
            <Route path="/" element={<Login />} />
            {/* <Route path="/register" element={<Register />} /> */}

            {/* Protected pages: only logged-in users can see them */}
            <Route element={<ProtectedRoute />}>
                {/* All these pages share the sidebar and the header */}
                <Route element={<DashboardLayout />}>
                    <Route path="/home" element={<Home />} />
                    <Route path="/workspace" element={<Workspace />} />
                    <Route path="/workspace/:workspaceId/tasks" element={<Tasks />} />
                    <Route path="/schedule" element={<Schedule />} />
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/members" element={<Members />} />
                </Route>
            </Route>
        </Routes>
    );
}

export default AppRoutes;
