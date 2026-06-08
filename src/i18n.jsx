// =============================================================================
// i18n — petit systeme de langue maison (pas de librairie externe)
// -----------------------------------------------------------------------------
// On expose un Context React qui fournit a toute l'app :
//   - lang        : 'en' | 'fr'
//   - setLang     : forcer une langue
//   - toggleLang  : basculer EN <-> FR
//   - content     : l'objet de contenu deja traduit (getContent(lang))
//   - ui          : les labels d'interface pour la langue active
//
// Pourquoi un Context ? Parce que plusieurs composants destructuraient le
// contenu au niveau module (hors composant) : ca ne se met jamais a jour. En
// passant par useI18n() DANS le composant, React re-rend tout quand la langue
// change.
// =============================================================================

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getContent, ui, languages, defaultLanguage } from './data/content'

const STORAGE_KEY = 'portfolio-lang'

const I18nContext = createContext(null)

function readInitialLang() {
  // 1) un choix deja memorise gagne toujours
  const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
  if (saved && languages.includes(saved)) return saved
  // 2) sinon EN par defaut (consigne : le site demarre en anglais)
  return defaultLanguage
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(readInitialLang)

  // Persiste le choix + met a jour <html lang="..."> pour le SEO / l'a11y.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => {
    const toggleLang = () => setLang((prev) => (prev === 'en' ? 'fr' : 'en'))
    return {
      lang,
      setLang,
      toggleLang,
      content: getContent(lang),
      ui: ui[lang],
    }
  }, [lang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within an <I18nProvider>')
  return ctx
}
