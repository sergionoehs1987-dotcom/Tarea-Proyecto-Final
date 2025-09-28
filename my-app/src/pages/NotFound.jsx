import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import useScrollToTop from "../hooks/useScrollToTop";

export default function NotFound() {
  useDocumentTitle("404 | MiSitio");
  useScrollToTop();

  return (
    <section className="section">
      <h1>404 - Página no encontrada</h1>
      <p>La ruta que buscas no existe.</p>
      <Link className="button" to="/">Volver al inicio</Link>
    </section>
  );
}