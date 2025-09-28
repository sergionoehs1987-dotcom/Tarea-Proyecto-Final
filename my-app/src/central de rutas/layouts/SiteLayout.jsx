import { Outlet } from "react-router-dom";
import NavBar from "../../components/NavBar.jsx"; 
import Footer from "../../components/Footer.jsx";

export default function SiteLayout() {
  return (
    <>
      <NavBar />
      <main className="container section">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}