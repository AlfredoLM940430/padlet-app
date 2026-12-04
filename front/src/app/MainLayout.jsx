// import { Toaster } from "react-hot-toast";
import { Suspense } from "react";
import Header from "../components/layout/header/Header";
import ErrorBoundary from "./components/ErrorBoundary";
import { Outlet } from "react-router";
import Footer from "../components/layout/footer/Footer";


export const MainLayout = () => {
    return (
        <div className="font-sans text-stone-900 bg-stone-50 min-h-screen">
            {/* <Toaster /> */}
            <Header />
            <main className="w-full pt-28 bg-surface min-h-[calc(100vh-4rem)]">
                <Suspense fallback={<div className="flex h-full items-center justify-center text-slate-400 text-sm">Cargando vista...</div>}>
                    <ErrorBoundary>
                        <Outlet />
                    </ErrorBoundary>
                </Suspense>
            </main>
            <Footer/>
        </div>
    );
}