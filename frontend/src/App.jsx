import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import TopNav from "./components/TopNav";
import UserRegister from "./pages/UserRegister";
import UserLogin from "./pages/UserLogin";
import VendorRegister from "./pages/VendorRegister";
import VendorLogin from "./pages/VendorLogin";
import DriverLogin from "./pages/DriverLogin";
import AdminLogin from "./pages/AdminLogin";
import AccountSettings from "./pages/AccountSettings";
import Home from "./pages/Home";
import About from "./pages/public/About";
import Booking from "./pages/public/Booking";
import Tracking from "./pages/public/Tracking";
import Helpline from "./pages/public/Helpline";
import Contact from "./pages/public/Contact";
import UserDashboard from "./pages/UserDashboard";
import VendorDashboard from "./pages/VendorDashboard";
import DriverDashboard from "./pages/DriverDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CabModule from "./pages/modules/CabModule";
import TransportModule from "./pages/modules/TransportModule";
import HolidayModule from "./pages/modules/HolidayModule";

const RoleBasedHome = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const homePathByRole = {
    vendor: "/vendor-dashboard",
    driver: "/driver-dashboard",
    admin: "/admin-dashboard"
  };

  if (token && homePathByRole[role]) {
    return <Navigate to={homePathByRole[role]} replace />;
  }

  return <Home />;
};

const App = () => {
  return (
    <>
      <TopNav />
      <main className="page-wrap">
        <Routes>
          <Route path="/" element={<RoleBasedHome />} />
        <Route path="/home" element={<RoleBasedHome />} />
        <Route path="/about" element={<About />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/helpline" element={<Helpline />} />
        <Route path="/contact" element={<Contact />} />
          <Route path="/modules/cab" element={<CabModule />} />
          <Route path="/modules/transport" element={<TransportModule />} />
          <Route path="/modules/holiday" element={<HolidayModule />} />
          <Route path="/account-settings" element={<AccountSettings />} />
          <Route path="/user-register" element={<UserRegister />} />
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/vendor-register" element={<VendorRegister />} />
          <Route path="/vendor-login" element={<VendorLogin />} />
          <Route path="/driver-login" element={<DriverLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          <Route
            path="/user-dashboard"
            element={(
              <ProtectedRoute requiredRole="user">
                <UserDashboard />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/vendor-dashboard"
            element={(
              <ProtectedRoute requiredRole="vendor">
                <VendorDashboard />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/driver-dashboard"
            element={(
              <ProtectedRoute requiredRole="driver">
                <DriverDashboard />
              </ProtectedRoute>
            )}
          />
          <Route
            path="/admin-dashboard"
            element={(
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            )}
          />

          <Route path="*" element={<RoleBasedHome />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
