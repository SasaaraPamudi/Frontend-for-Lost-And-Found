import React from "react";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { UserProvider } from "./context/UserContext";
import Navbar from "./components/Navbar";

function App() {
    return (
        <AuthProvider>
            <UserProvider>
                <div className="min-h-screen w-screen flex flex-col items-center justify-center text-white">
                    <Navbar />
                    <div className="w-full max-w-3xl px-4">
                        <AppRoutes />
                    </div>
                </div>
            </UserProvider>
        </AuthProvider>
    );
}

export default App;
