import { BrowserRouter, Routes, Route } from "react-router";
import Auth from "../Pages/Auth/Auth";
import Register from "../Pages/Auth/Register/Register";
import NavBar from "../Components/NavBar/NavBar";
import Error from "../Pages/Error/Error";
import Login from "../Pages/Auth/Login/Login";
import Home from "../Pages/Home/Home";
import AuthCheck from "../AuthCheck/AuthCheck";

const MainLayout = () => {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <AuthCheck>
              <Home />
            </AuthCheck>
          }
        />
        <Route path="auth" element={<Auth />} />
        <Route path="/login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
};

export default MainLayout;
