import React from "react";
import "./app.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import {
  LoginPage,
  SignUp,
  ProductInfo,
  CreatePost,
  Header,
  Home,
  MarketPlace,
  MyProfile,
  Notification,
  Profile,
  UploadPost,
  UploadStory,
  UserProfile,
  Foryou,
  UploadReel,
  EditUserDetails,
  AddProduct,
  EditPost,
  MyProducts,
} from "./Components/index/index";
import { AuthContexts, AuthProvider } from "./Components/contexts/AuthContext";
import { NotificationProvider } from "./Components/contexts/NotificationContext";

// Protected Route Component
function ProtectedRoute({ children }) {
  const { user, isAuthenticated } = AuthContexts();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

// Public Route Component (accessible only when NOT logged in)
function PublicRoute({ children }) {
  const { isAuthenticated } = AuthContexts();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function AppRoutes() {
  const location = useLocation();
  const { isAuthenticated } = AuthContexts();
  const isAuthPage = ["/login", "/signup"].includes(location.pathname);

  return (
    <>
      {!isAuthPage && <Header />}
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <SignUp />
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/foryou"
          element={
            <ProtectedRoute>
              <Foryou />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/createpost"
          element={
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/uploadreel"
          element={
            <ProtectedRoute>
              <UploadReel />
            </ProtectedRoute>
          }
        />

        <Route
          path="/editpost/:id"
          element={
            <ProtectedRoute>
              <EditPost />
            </ProtectedRoute>
          }
        />

        <Route
          path="/uploadpost"
          element={
            <ProtectedRoute>
              <UploadPost />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edituserdetails/:id"
          element={
            <ProtectedRoute>
              <EditUserDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/myprofile"
          element={
            <ProtectedRoute>
              <MyProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/addproduct"
          element={
            <ProtectedRoute>
              <AddProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/productinfo/:id"
          element={
            <ProtectedRoute>
              <ProductInfo />
            </ProtectedRoute>
          }
        />
        <Route
          path="/myproducts"
          element={
            <ProtectedRoute>
              <MyProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/uploadstory"
          element={
            <ProtectedRoute>
              <UploadStory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/marketplace"
          element={
            <ProtectedRoute>
              <MarketPlace />
            </ProtectedRoute>
          }
        />
        <Route
          path="/userprofile/:id"
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notification"
          element={
            <ProtectedRoute>
              <Notification />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <NotificationProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </NotificationProvider>
    </Router>
  );
}

export default App;
