import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import CarDetails from "./pages/CarDetails.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import { translations, getInitialLanguage, saveLanguage } from "./i18n.js";
import { getSettings } from "./api.js";

function App() {
  const [lang, setLang] = useState(getInitialLanguage());
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.dir = translations[lang]?.dir || "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (err) {
        console.error("Could not load showroom settings:", err);
      }
    }
    loadSettings();
  }, []);

  function t(key) {
    return translations[lang]?.[key] || translations.fr[key] || key;
  }

  return (
    <>
      <Navbar lang={lang} setLang={setLang} t={t} settings={settings} />

      <main>
        <Routes>
          <Route path="/" element={<Home lang={lang} t={t} />} />
          <Route
            path="/cars/:id"
            element={<CarDetails lang={lang} t={t} settings={settings} />}
          />
          <Route
            path="/contact"
            element={<Contact lang={lang} t={t} settings={settings} />}
          />
          <Route path="*" element={<NotFound lang={lang} t={t} />} />
        </Routes>
      </main>

      <Footer lang={lang} t={t} settings={settings} />
    </>
  );
}

export default App;