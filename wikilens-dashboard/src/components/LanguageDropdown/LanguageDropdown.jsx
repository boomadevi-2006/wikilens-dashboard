import { useEffect, useRef, useState } from 'react';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useLanguage } from '../../context/languageContext.js';
import './LanguageDropdown.css';

const LANGS = [
  { id: 'en', name: 'English', flag: '🇬🇧' },
  { id: 'es', name: 'Spanish', flag: '🇪🇸' },
  { id: 'fr', name: 'French', flag: '🇫🇷' },
  { id: 'de', name: 'German', flag: '🇩🇪' },
  { id: 'it', name: 'Italian', flag: '🇮🇹' },
  { id: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { id: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { id: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { id: 'ru', name: 'Russian', flag: '🇷🇺' },
  { id: 'hi', name: 'Hindi', flag: '🇮🇳' },
];

function LanguageDropdown() {
  const [open, setOpen] = useState(false);
  const { lang: selectedId, setLang: setSelectedId } = useLanguage();
  const containerRef = useRef(null);

  useClickOutside(containerRef, () => setOpen(false));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const selected = LANGS.find((l) => l.id === selectedId) ?? LANGS[0];

  return (
    <div className={`ld${open ? ' open' : ''}`} ref={containerRef}>
      <button
        type="button"
        className="ld-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="ld-current">
          <span className="ld-flag" aria-hidden="true">{selected.flag}</span>
          <span className="ld-name">{selected.name}</span>
        </span>
        <span className="ld-arrow" aria-hidden="true">▾</span>
      </button>

      {open && (
        <ul className="ld-menu" role="listbox" aria-activedescendant={`opt-${selected.id}`}>
          {LANGS.map((lang) => {
            const isSelected = lang.id === selectedId;
            return (
              <li
                key={lang.id}
                id={`opt-${lang.id}`}
                role="option"
                aria-selected={isSelected}
                className="ld-option"
                data-selected={isSelected ? 'true' : 'false'}
                tabIndex={0}
                onClick={() => {
                  setSelectedId(lang.id);
                  setOpen(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(lang.id);
                    setOpen(false);
                  }
                }}
              >
                <span className="ld-label">
                  <span className="ld-flag" aria-hidden="true">{lang.flag}</span>
                  <span className="ld-name">{lang.name}</span>
                </span>
                <span className="ld-check" aria-hidden="true">✓</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default LanguageDropdown;
export { LanguageDropdown };
