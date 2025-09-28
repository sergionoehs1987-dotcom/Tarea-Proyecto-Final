import useDocumentTitle from "../hooks/useDocumentTitle";
import useScrollToTop from "../hooks/useScrollToTop";

export default function Nosotros() {
  useDocumentTitle("Nosotros | MiSitio");
  useScrollToTop();

  return (
    <section className="section">
      <h1>Nosotros</h1>
      <p>
        Aqui conoceras a nuestro equipo, cual es nuestra misión y nuestros valores
      </p>
     
    </section>
  );
}
