import { useState } from "react";
import { useTranslation } from "react-i18next";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

function ContactForm() {
  const { t } = useTranslation();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");

    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";

      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Contact request failed");
      }

      setForm(initialForm);
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <input className="form-field" name="name" onChange={updateField} placeholder={t("contact.fields.name")} required value={form.name} />
        <input className="form-field" name="email" onChange={updateField} placeholder={t("contact.fields.email")} required type="email" value={form.email} />
      </div>
      <input className="form-field" name="subject" onChange={updateField} placeholder={t("contact.fields.subject")} required value={form.subject} />
      <textarea className="form-field min-h-44 resize-y" name="message" onChange={updateField} placeholder={t("contact.fields.message")} required value={form.message} />

      <div className="flex flex-wrap items-center gap-4">
        <button className="comic-button" disabled={status === "loading"} type="submit">
          {status === "loading" ? t("contact.sending") : t("contact.send")}
        </button>

        {status === "success" && <p className="text-electric">{t("contact.success")}</p>}
        {status === "error" && <p className="text-action">{t("contact.error")}</p>}
      </div>
    </form>
  );
}

export default ContactForm;
