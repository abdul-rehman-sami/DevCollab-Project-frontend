import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

// Wrap pages with this to make them "logged in only".
// It asks the backend who is logged in (using the token cookie).
//   - logged in      -> show the page
//   - not logged in  -> go to the login page
function ProtectedRoute() {
  // "checking" -> waiting for the backend
  // "yes"      -> logged in
  // "no"       -> not logged in
  const [loggedIn, setLoggedIn] = useState("checking");

  // The logged-in user's details (name, email, ...)
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function checkLogin() {
      try {
        const response = await fetch("/api/auth/me");

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          setLoggedIn("yes");
        } else {
          setLoggedIn("no");
        }
      } catch {
        setLoggedIn("no"); // backend not reachable
      }
    }

    checkLogin();
  }, []);

  // 1. Still waiting for the backend
  if (loggedIn === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center font-sans text-slate-400">
        Loading...
      </div>
    );
  }

  // 2. Not logged in: send to the login page
  if (loggedIn === "no") {
    return <Navigate to="/" replace />;
  }

  // 3. Logged in: show the page (Outlet = the page inside this route).
  //    "context" passes the user down, so the page can use it.
  return <Outlet context={user} />;
}

export default ProtectedRoute;
