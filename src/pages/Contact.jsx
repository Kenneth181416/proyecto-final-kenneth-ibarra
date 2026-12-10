import { useState } from "react";
import { profile } from "../data/profile";

const initialForm = {
  nombre: "",
  apellidos: "",
  correo: "",
  telefono: "",
  descripcion: "",
};

// Permite solo letras (incluye tildes y ñ) y espacios
const ONLY_LETTERS_REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "nombre" || name === "apellidos") {
      if (!ONLY_LETTERS_REGEX.test(value) || value.length > 20) return;
    }

    if (name === "telefono") {
      const onlyNumbers = value.replace(/\D/g, "");
      setForm((prev) => ({ ...prev, telefono: onlyNumbers }));
      setErrors((prev) => ({ ...prev, telefono: "" }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio.";
    } else if (form.nombre.trim().length > 20 || !ONLY_LETTERS_REGEX.test(form.nombre)) {
      newErrors.nombre = "Solo se permiten letras (máximo 20 caracteres).";
    }

    if (!form.apellidos.trim()) {
      newErrors.apellidos = "Los apellidos son obligatorios.";
    } else if (form.apellidos.trim().length > 20 || !ONLY_LETTERS_REGEX.test(form.apellidos)) {
      newErrors.apellidos = "Solo se permiten letras (máximo 20 caracteres).";
    }

    if (!form.correo.trim()) {
      newErrors.correo = "El correo es obligatorio.";
    } else if (!EMAIL_REGEX.test(form.correo.trim())) {
      newErrors.correo = "Ingresa un correo electrónico válido.";
    }

    if (!form.telefono.trim()) {
      newErrors.telefono = "El teléfono es obligatorio.";
    } else if (!/^\d+$/.test(form.telefono)) {
      newErrors.telefono = "Solo se permiten números.";
    }

    if (!form.descripcion.trim()) {
      newErrors.descripcion = "La descripción del proyecto es obligatoria.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedName(form.nombre.trim());
    setForm(initialForm);
    setErrors({});
  };

  return (
    <main className="section container">
      {/* Título de la página */}
      <h2>Contacto</h2>
      <p className="section-sub">
        ¿Tienes un proyecto o una oportunidad? Escríbeme y con gusto conversamos.
      </p>

      {/* Formulario de contacto */}
      <section className="contact-wrapper">
        {submittedName ? (
          <div className="card thanks-card" role="status">
            <h3>¡Gracias por tu mensaje, {submittedName}!</h3>
            <p>
              Tu solicitud fue enviada correctamente. Te responderé lo antes posible a través de tu
              correo o teléfono.
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setSubmittedName("")}
            >
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form className="card contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="nombre">Nombre *</label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  value={form.nombre}
                  onChange={handleChange}
                  maxLength={20}
                  placeholder="Tu nombre"
                  required
                />
                {errors.nombre && <span className="field-error">{errors.nombre}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="apellidos">Apellidos *</label>
                <input
                  id="apellidos"
                  name="apellidos"
                  type="text"
                  value={form.apellidos}
                  onChange={handleChange}
                  maxLength={20}
                  placeholder="Tus apellidos"
                  required
                />
                {errors.apellidos && <span className="field-error">{errors.apellidos}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="correo">Correo electrónico *</label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  value={form.correo}
                  onChange={handleChange}
                  placeholder="ejemplo@correo.com"
                  required
                />
                {errors.correo && <span className="field-error">{errors.correo}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="telefono">Teléfono *</label>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  inputMode="numeric"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="3001234567"
                  required
                />
                {errors.telefono && <span className="field-error">{errors.telefono}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="descripcion">Descripción del proyecto *</label>
              <textarea
                id="descripcion"
                name="descripcion"
                rows="4"
                value={form.descripcion}
                onChange={handleChange}
                placeholder="Cuéntame sobre tu proyecto, idea o vacante..."
                required
              />
              {errors.descripcion && <span className="field-error">{errors.descripcion}</span>}
            </div>

            <button type="submit" className="btn btn-primary">
              Enviar email
            </button>
          </form>
        )}
      </section>

      {/* Testimonios (5 mensajes) */}
      <section className="stack-block">
        <h3 className="stack-heading">Testimonios</h3>
        <p className="section-sub">Lo que dicen personas con las que he estudiado y trabajado</p>
        <div className="grid">
          {profile.testimonios.map((item) => (
            <article className="card testimonial-card" key={item.id}>
              <p className="testimonial-quote">“{item.texto}”</p>
              <div className="testimonial-author">
                <strong>{item.nombre}</strong>
                <span>{item.rol}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
