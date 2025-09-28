import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import routes from "./principal_con_useRouters/router/index.jsx";
import Footer from "./components/Footer.jsx";
import SiteLayout from "./central de rutas/layouts/SiteLayout.jsx";
export default function App() {
const element = useRoutes(routes);
return (
    <>
     <Suspense fallback={<div style={{ padding: 24 }}>Cargando…</div>}>
      {element}
    </Suspense>
    <Footer />
    </>
 
  );
}


