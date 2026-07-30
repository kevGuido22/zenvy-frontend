import { BrowserRouter, Routes, Route } from "react-router";
import { ROUTE_PATHS } from ".";
import Home from "../pages/Home";
import PlaceDetail from "../pages/PlaceDetail";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import AddPlace from "../pages/AddPlace";

const MainRouter = () => {
  return (
    <Routes>
      <Route path={ROUTE_PATHS.HOME} element={<Home />} />
      <Route path={ROUTE_PATHS.LOGIN} element={<Login />} />
      <Route path={ROUTE_PATHS.SIGNUP} element={<SignUp />} />
      <Route path={ROUTE_PATHS.PLACE_DETAIL} element={<PlaceDetail />} />
      <Route path={ROUTE_PATHS.ADD_PLACE} element={<AddPlace />} />
    </Routes>
  );
};

export default MainRouter;
