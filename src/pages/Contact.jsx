import { useEffect, useState } from "react";
import { getSettings } from "../api.js";

function Contact() {
  const [settings, setSettings] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadSettings();
  }, []);

  if (error) {
    return (
      <section className="page">
        <div className="container contact-page">
          <p className="message error">{error}</p>
        </div>
      </section>
    );
  }

  if (!settings) {
    return (
      <section className="page">
        <div className="container contact-page">
          <p className="message">Chargement contact...</p>
        </div>
      </section>
    );
  }

  const whatsappLink = settings.whatsapp
    ? `https://wa.me/${settings.whatsapp}`
    : null;

  return (
    <section className="page">
      <div className="container contact-page">
        <div className="hero-kicker">Contact showroom</div>

        <h1>{settings.showroom_name || "Contactez-nous"}</h1>

        <p>
          Pour plus d'informations sur une voiture, contactez directement le
          showroom.
        </p>

        <div className="contact-box">
          <p>
            <strong>Téléphone:</strong> {settings.phone || "À remplir"}
          </p>

          <p>
            <strong>WhatsApp:</strong>{" "}
            {whatsappLink ? (
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                {settings.whatsapp}
              </a>
            ) : (
              "À remplir"
            )}
          </p>

          <p>
            <strong>Email:</strong> {settings.email || "À remplir"}
          </p>

          <p>
            <strong>Adresse:</strong> {settings.address || "À remplir"}
          </p>

          <p>
            <strong>Facebook:</strong>{" "}
            {settings.facebook ? (
              <a href={settings.facebook} target="_blank" rel="noreferrer">
                Voir Facebook
              </a>
            ) : (
              "À remplir"
            )}
          </p>

          <p>
            <strong>Instagram:</strong>{" "}
            {settings.instagram ? (
              <a href={settings.instagram} target="_blank" rel="noreferrer">
                Voir Instagram
              </a>
            ) : (
              "À remplir"
            )}
          </p>

          <p>
            <strong>TikTok:</strong>{" "}
            {settings.tiktok ? (
              <a href={settings.tiktok} target="_blank" rel="noreferrer">
                Voir TikTok
              </a>
            ) : (
              "À remplir"
            )}
          </p>
        </div>

        {whatsappLink && (
          <a className="btn" href={whatsappLink} target="_blank" rel="noreferrer">
            Contacter sur WhatsApp
          </a>
        )}
      </div>
    </section>
  );
}

export default Contact;