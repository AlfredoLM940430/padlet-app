import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { defaultView, isAutorized } from "./defaultView";

export default function RouteGuard({ vista, children }) {
    const { user } = useAuth();

    if (!isAutorized(user?.userLevel, vista)) {
        const destino = defaultView(user?.userLevel);
        return <Navigate to={destino ? `/${destino}` : "/login"} replace />;
    }

    return children ?? <Outlet />;
}