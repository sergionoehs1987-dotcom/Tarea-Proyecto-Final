import useDocumentTitle from "../hooks/useDocumentTitle";
import useScrollToTop from "../hooks/useScrollToTop";

export default function Servicios() {
  useDocumentTitle("Servicios | MiSitio");
  useScrollToTop();

  return (
    <section className="section">
      <h1>Servicios</h1>
 
      <ul>
        <li>Desarrollo web</li>
        <li>E-commerce</li>
        <li>Aplicaciones móviles</li>
      </ul>
    </section>
  );
}
