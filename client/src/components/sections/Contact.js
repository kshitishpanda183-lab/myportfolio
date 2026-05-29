import { useTranslation } from "react-i18next";
import ContactForm from "../ui/ContactForm";
import Section from "../ui/Section";

function Contact() {
  const { t } = useTranslation();

  return (
    <Section id="contact" title={t("sections.contact")}>
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="comic-panel">
          <p className="font-mono text-sm uppercase text-action">{t("contact.eyebrow")}</p>
          <h3 className="mt-3 font-display text-3xl font-black uppercase">
            {t("contact.title")}
          </h3>
          <p className="mt-4 leading-7 text-paper/70">
            {t("contact.description")}
          </p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}

export default Contact;
