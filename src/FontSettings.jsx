import { useState, useEffect } from 'react';

export default function FontSettings() {
  const [open, setOpen] = useState(false);
  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('hisabkhata_font_size');
    return saved ? Number(saved) : 16;
  });
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('hisabkhata_lang') || 'en';
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    localStorage.setItem('hisabkhata_font_size', fontSize);
  }, [fontSize]);

  const handleLanguageChange = (newLang) => {
    if (newLang === lang) return;
    setLang(newLang);
    localStorage.setItem('hisabkhata_lang', newLang);
    window.location.reload();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center justify-center w-12 h-12 rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 transition"
        title="Settings"
      >
        ⚙️
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-xs rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'সেটিংস' : 'Settings'}
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="text-slate-500 hover:text-slate-800 dark:hover:text-white text-lg"
              >
                ✕
              </button>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {lang === 'bn' ? 'ভাষা (Language)' : 'Language'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleLanguageChange('bn')}
                  className={`py-2 rounded-xl text-sm font-semibold transition ${
                    lang === 'bn'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  বাংলা
                </button>
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`py-2 rounded-xl text-sm font-semibold transition ${
                    lang === 'en'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {lang === 'bn' ? 'ফন্ট সাইজ' : 'Font Size'}:{' '}
                <span className="text-emerald-600 font-bold">{fontSize}px</span>
              </label>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setFontSize((s) => Math.max(12, s - 1))}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 font-bold text-slate-900 dark:text-white"
                >
                  A-
                </button>
                <input
                  type="range"
                  min="12"
                  max="22"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
                <button
                  onClick={() => setFontSize((s) => Math.min(22, s + 1))}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 font-bold text-slate-900 dark:text-white"
                >
                  A+
                </button>
              </div>
            </div>

            <button
              onClick={() => setFontSize(16)}
              className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              {lang === 'bn' ? 'ডিফল্ট ফন্ট (16px)' : 'Reset Default (16px)'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
