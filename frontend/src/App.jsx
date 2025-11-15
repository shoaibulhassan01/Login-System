import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import EmailVerificationPage from "./pages/EmailVerificationPage";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/authStore";
import Home from "./pages/Home";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";


const ProtectedRoute = ({ children }) => {
	const { isAuthenticated, user } = useAuthStore();

	if (!isAuthenticated) {
		return <Navigate to='/login' replace />;
	}

	if (!user.isVerified) {
		return <Navigate to='/verify-email' replace />;
	}

	return children;
};

const RedirectAuthenticatedUser = ({children}) => {
  const {isAuthenticated,user} = useAuthStore()
  if(isAuthenticated && user.isVerified){
    return <Navigate to="/" replace />
  }
return children  
}


function App() {
  const { checkAuth,  user} = useAuthStore();

  useEffect(()=>{
    checkAuth()
  },[checkAuth])
console.log("user", user)
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-purple-800 to-purple-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(128,0,128,0.3),_transparent)] opacity-40 animate-pulse"></div>

      {/* Left Ball */}
      <div className="absolute left-10 top-1/4 w-32 h-32 bg-purple-700 rounded-full blur-xl opacity-70 animate-side-ball shadow-2xl"></div>

      {/* Right Ball */}
      <div className="absolute right-10 top-2/3 w-32 h-40 bg-purple-600 rounded-full blur-2xl opacity-60 animate-side-ball shadow-purple-800/50"></div>

      {/* Center Content */}
      <div className="z-10 text-center text-white">
        <Routes>
          <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>} />
          <Route path="/signup" element={<RedirectAuthenticatedUser><SignUpPage/></RedirectAuthenticatedUser>} />
          <Route path="/login" element={<RedirectAuthenticatedUser><LoginPage/></RedirectAuthenticatedUser>} />
          <Route path="/verify-email" element={<EmailVerificationPage />} />
          <Route path="/forgot-password" element={<RedirectAuthenticatedUser> <ForgotPasswordPage/> </RedirectAuthenticatedUser>} />
          <Route path="/reset-password/:token" element={<RedirectAuthenticatedUser> <ResetPasswordPage/> </RedirectAuthenticatedUser>} />
        </Routes>
        <Toaster />
      </div>
    </div>
  );
}

export default App;
