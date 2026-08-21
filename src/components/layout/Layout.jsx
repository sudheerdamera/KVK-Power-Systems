import TopHeader from "./TopHeader";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <TopHeader />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;