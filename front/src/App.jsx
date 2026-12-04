import { AuthProvider } from './app/auth/AuthProvider';
import { AppRoutes } from './app/routes/AppRoutes';

function App() {
    return (
        <AuthProvider>
            <AppRoutes/>
        </AuthProvider>
    );
}

export default App;