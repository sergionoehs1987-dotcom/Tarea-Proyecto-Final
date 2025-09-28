export default function Contactanos() {
  return (
    <section className="section">
      <h1>Contáctanos</h1>
      <p>Completa el formulario y responderemos a la brevedad.</p>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <label>
          Tu Nombre
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            required
          />
        </label>

        <label>
          Tu Correo
          <input
            type="email"
            name="correo"
            placeholder="tucorreo@gmail.com"
            required
          />
        </label>

        <label>
          Dejanos un Mensaje
          <textarea
            name="mensaje"
            rows="5"
            placeholder="¿Cuentanos cómo podemos ayudarte?"
            required
          />
        </label>

        <button className="button" type="submit">
          Enviar
        </button>
      </form>
    </section>
  );
}
