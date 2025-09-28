import { createBrowserRouter } from "react-router-dom";
import SiteLayout from "../../central de rutas/layouts/SiteLayout.jsx";
import Inicio from "../pages/Inicio.jsx";
import Nosotros from "../pages/Nosotros.jsx";
import Servicios from "../pages/Servicios.jsx";
import Contactanos from "../pages/Contactanos.jsx";
import NotFound from "../pages/NotFound.jsx";

function RouterError() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Algo salió mal</h1>
      <p>Revisa la consola.</p>
    </div>
  );
}

export default createBrowserRouter([
  {
    element: <SiteLayout />,
    errorElement: <RouterError />,
    children: [
      { path: "/", element: <Inicio /> },
      { path: "/nosotros", element: <Nosotros /> },
      { path: "/servicios", element: <Servicios /> },
      { path: "/contactanos", element: <Contactanos /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);