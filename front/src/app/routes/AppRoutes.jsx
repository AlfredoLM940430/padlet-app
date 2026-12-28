import { lazy } from 'react';
import { useAuth } from '../hooks/useAuth';
import { defaultView } from './components/defaultView';
import { Navigate, Route, Routes } from 'react-router';
import ProtectedRoute from './components/ProtectedRoute';
import { MainLayout } from '../MainLayout';
import RouteGuard from './components/RouterGuard';

const Login = lazy(() => import('../../features/login/Login')); 
const AutoRegister = lazy(() => import('../../features/autoregister/AutoRegister')); 
const AvisosOficiales = lazy(() => import('../../features/avisos/AvisosOficiales')); 
const MetasObjetivos = lazy(() => import('../../features/metas/MetasObjetivos')); 
const NotasInteres = lazy(() => import('../../features/notas/NotasInteres')); 
const MetasDetalle = lazy(() => import('../../features/metas-detalle/MetasDetalle')); 
const Configuracion = lazy(() => import('../../features/configuracion/Configuracion')); 

function RedirectInicio() {
    const { user } = useAuth();
    console.log(user);
    
    const destino = defaultView(user?.userLevel);
    return <Navigate to={destino ? `/${destino}` : "/login"} replace />;
}

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<AutoRegister />} />

            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route index element={<RedirectInicio />} />

                    <Route element={<RouteGuard vista="avisos" />}>
                        <Route path="avisos" element={<AvisosOficiales />} />
                    </Route>

                    <Route element={<RouteGuard vista="metas" />}>
                        <Route path="metas" element={<MetasObjetivos />} />
                    </Route>

                    <Route element={<RouteGuard vista="notas" />}>
                        <Route path="notas" element={<NotasInteres />} />
                    </Route>

                    <Route element={<RouteGuard vista="metas-detalle" />}>
                        <Route path="metas-detalle" element={<MetasDetalle />} />
                    </Route>
                    <Route element={<RouteGuard vista="configuracion" />}>
                        <Route path="configuracion" element={<Configuracion />} />
                    </Route>

                    {/* 
                    <Route element={<RouteGuard vista="agregarColaborador" />}>
                        <Route path="agregarColaborador" element={<AddColaborador />} />
                    </Route> */}

                    <Route path="*" element={<div className="...">Página no encontrada.</div>} />

                </Route>
            </Route>
        </Routes>
)}