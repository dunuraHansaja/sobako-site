import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { EXACT_SI, PATTERN_SI, translateToSinhala } from '../data/sinhalaTranslations.js';

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => { },
  toggleLanguage: () => { },
  isTranslating: false,
  t: (text) => text,
});

const STORAGE_LANG_KEY = 'sobako_site_language_v1';
const STORAGE_CACHE_KEY = 'sobako_si_translate_cache_v1';
const BATCH_DELIM = '\n[[[SBK]]]\n';

// WeakMaps keep original English text losslessly with zero memory leaks
const originalTextMap = new WeakMap();
const originalPlaceholderMap = new WeakMap();

// Load persistent English -> Sinhala cache
let memoryCache = {};
try {
  const savedCache = localStorage.getItem(STORAGE_CACHE_KEY);
  if (savedCache) {
    memoryCache = JSON.parse(savedCache) || {};
  }
} catch {
  memoryCache = {};
}

let cacheSaveTimer = null;
function scheduleCacheSave() {
  if (cacheSaveTimer) clearTimeout(cacheSaveTimer);
  cacheSaveTimer = setTimeout(() => {
    try {
      const keys = Object.keys(memoryCache);
      if (keys.length > 2500) {
        const trimmed = {};
        keys.slice(-2000).forEach((k) => {
          trimmed[k] = memoryCache[k];
        });
        memoryCache = trimmed;
      }
      localStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify(memoryCache));
    } catch {
      // ignore storage quota errors
    }
  }, 400);
}

function shouldSkipElement(el) {
  if (!el || el.nodeType !== 1) return false;
  const tag = el.tagName;
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'SVG' || tag === 'CODE') {
    return true;
  }
  if (el.closest && el.closest('[data-no-translate="true"]')) {
    return true;
  }
  return false;
}

function isTranslatableEnglish(str) {
  const trimmed = str.trim();
  if (!trimmed) return false;
  // Must contain at least two Latin letters (skip pure numbers, symbols, arrows, LKR-only codes)
  if (!/[A-Za-z]{2,}/.test(trimmed)) return false;
  // Skip emails, URLs, pure currency numbers like "LKR 495.00" or "Rs. 165.00"
  if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(trimmed)) return false;
  if (/^https?:\/\//i.test(trimmed)) return false;
  if (/^(LKR|Rs\.?|USD|\$)\s*[0-9,.\s/-]+$/i.test(trimmed)) return false;
  if (/^\+?\d[\d\s()-]{6,}$/.test(trimmed)) return false;
  // Skip if already predominantly Sinhala
  if (/[\u0D80-\u0DFF]/.test(trimmed) && !/[A-Za-z]{3,}/.test(trimmed)) return false;
  return true;
}

function getCuratedOrCached(rawText) {
  const trimmed = rawText.trim();
  const lead = rawText.match(/^\s*/)[0];
  const trail = rawText.match(/\s*$/)[0];

  if (EXACT_SI[trimmed]) {
    return { hit: true, value: `${lead}${EXACT_SI[trimmed]}${trail}` };
  }
  for (const rule of PATTERN_SI) {
    if (rule.regex.test(trimmed)) {
      return { hit: true, value: `${lead}${trimmed.replace(rule.regex, rule.replace)}${trail}` };
    }
  }
  if (memoryCache[trimmed]) {
    return { hit: true, value: `${lead}${memoryCache[trimmed]}${trail}` };
  }
  return { hit: false, value: rawText };
}

async function fetchSinhalaBatch(uniqueStrings) {
  if (!uniqueStrings.length) return {};
  const joined = uniqueStrings.join(BATCH_DELIM);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=si&dt=t&q=${encodeURIComponent(
    joined
  )}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const translatedFull = Array.isArray(data?.[0])
    ? data[0].map((seg) => (Array.isArray(seg) ? seg[0] : '')).join('')
    : '';

  const parts = translatedFull.split(/\s*\[\[\[SBK\]\]\]\s*/);
  const map = {};

  if (parts.length === uniqueStrings.length) {
    uniqueStrings.forEach((src, i) => {
      const cleaned = (parts[i] || '').trim();
      if (cleaned) {
        map[src] = cleaned;
        memoryCache[src] = cleaned;
      }
    });
    scheduleCacheSave();
    return map;
  }

  // Fallback: translate individually if delimiter split shifted
  for (const src of uniqueStrings) {
    try {
      const singleUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=si&dt=t&q=${encodeURIComponent(
        src
      )}`;
      const r = await fetch(singleUrl);
      if (!r.ok) continue;
      const d = await r.json();
      const out = Array.isArray(d?.[0])
        ? d[0].map((seg) => (Array.isArray(seg) ? seg[0] : '')).join('').trim()
        : '';
      if (out) {
        map[src] = out;
        memoryCache[src] = out;
      }
    } catch {
      // ignore individual failure
    }
  }
  scheduleCacheSave();
  return map;
}

function collectNodes(root) {
  const textNodes = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.parentElement || shouldSkipElement(node.parentElement)) {
        return NodeFilter.FILTER_REJECT;
      }
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_SKIP;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    textNodes.push(current);
    current = walker.nextNode();
  }

  const inputs = root.querySelectorAll
    ? Array.from(root.querySelectorAll('input[placeholder], textarea[placeholder]')).filter(
      (el) => !shouldSkipElement(el)
    )
    : [];

  return { textNodes, inputs };
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'si' ? 'si' : 'en';
    } catch {
      return 'en';
    }
  });
  const [isTranslating, setIsTranslating] = useState(false);

  const setLanguage = useCallback((nextLang) => {
    const normalized = nextLang === 'si' ? 'si' : 'en';
    setLanguageState(normalized);
    try {
      localStorage.setItem(STORAGE_LANG_KEY, normalized);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'si' : 'en');
  }, [language, setLanguage]);

  const t = useCallback(
    (text) => {
      if (language !== 'si' || !text) return text;
      const lookup = getCuratedOrCached(text);
      return lookup.hit ? lookup.value : translateToSinhala(text);
    },
    [language]
  );

  useEffect(() => {
    document.documentElement.lang = language === 'si' ? 'si' : 'en';
    document.documentElement.classList.toggle('lang-si', language === 'si');
    document.title =
      language === 'si'
        ? 'සොබාකෝ (Sobako) — සාම්ප්‍රදායික සහල්. දෛනික පෝෂණය.'
        : 'Sobako — Traditional Rice. Daily Goodness.';

    const rootEl = document.getElementById('root');
    if (!rootEl) return;

    let cancelled = false;
    let observer = null;
    let rafId = null;
    const inFlight = new Set();

    const restoreEnglish = () => {
      const { textNodes, inputs } = collectNodes(rootEl);
      for (const node of textNodes) {
        if (originalTextMap.has(node)) {
          const orig = originalTextMap.get(node);
          if (node.nodeValue !== orig) node.nodeValue = orig;
        }
      }
      for (const input of inputs) {
        if (originalPlaceholderMap.has(input)) {
          const origPh = originalPlaceholderMap.get(input);
          if (input.getAttribute('placeholder') !== origPh) {
            input.setAttribute('placeholder', origPh);
          }
        }
      }
    };

    const translateDomPass = async () => {
      if (cancelled) return;
      if (observer) observer.disconnect();

      const { textNodes, inputs } = collectNodes(rootEl);
      const pendingTextNodes = [];
      const pendingInputs = [];
      const missingSet = new Set();

      for (const node of textNodes) {
        if (!originalTextMap.has(node)) {
          originalTextMap.set(node, node.nodeValue);
        }
        const orig = originalTextMap.get(node);
        if (!isTranslatableEnglish(orig)) continue;

        const lookup = getCuratedOrCached(orig);
        if (lookup.hit) {
          if (node.nodeValue !== lookup.value) node.nodeValue = lookup.value;
        } else {
          // Apply instant partial phrase fallback while full translation loads
          const fallback = translateToSinhala(orig);
          if (fallback !== orig && node.nodeValue !== fallback) {
            node.nodeValue = fallback;
          }
          const key = orig.trim();
          pendingTextNodes.push({ node, orig, key });
          if (!inFlight.has(key)) missingSet.add(key);
        }
      }

      for (const input of inputs) {
        if (!originalPlaceholderMap.has(input)) {
          originalPlaceholderMap.set(input, input.getAttribute('placeholder') || '');
        }
        const origPh = originalPlaceholderMap.get(input);
        if (!isTranslatableEnglish(origPh)) continue;

        const lookup = getCuratedOrCached(origPh);
        if (lookup.hit) {
          if (input.getAttribute('placeholder') !== lookup.value) {
            input.setAttribute('placeholder', lookup.value);
          }
        } else {
          const key = origPh.trim();
          pendingInputs.push({ input, origPh, key });
          if (!inFlight.has(key)) missingSet.add(key);
        }
      }

      if (observer && !cancelled) {
        observer.observe(rootEl, { childList: true, subtree: true });
      }

      const missingList = Array.from(missingSet);
      if (missingList.length === 0) return;

      missingList.forEach((k) => inFlight.add(k));
      setIsTranslating(true);

      // Chunk into ~1100-char batches for fast parallel translation
      const batches = [];
      let currentBatch = [];
      let currentLen = 0;
      for (const str of missingList) {
        if (currentBatch.length > 0 && currentLen + str.length > 1100) {
          batches.push(currentBatch);
          currentBatch = [];
          currentLen = 0;
        }
        currentBatch.push(str);
        currentLen += str.length + BATCH_DELIM.length;
      }
      if (currentBatch.length > 0) batches.push(currentBatch);

      try {
        await Promise.all(
          batches.map((batch) =>
            fetchSinhalaBatch(batch).catch(() => ({}))
          )
        );
      } finally {
        missingList.forEach((k) => inFlight.delete(k));
        if (!cancelled) setIsTranslating(false);
      }

      if (cancelled) return;

      // Apply newly fetched translations cleanly
      if (observer) observer.disconnect();
      for (const { node, orig, key } of pendingTextNodes) {
        if (!node.isConnected) continue;
        if (memoryCache[key]) {
          const lead = orig.match(/^\s*/)[0];
          const trail = orig.match(/\s*$/)[0];
          node.nodeValue = `${lead}${memoryCache[key]}${trail}`;
        }
      }
      for (const { input, origPh, key } of pendingInputs) {
        if (!input.isConnected) continue;
        if (memoryCache[key]) {
          const lead = origPh.match(/^\s*/)[0];
          const trail = origPh.match(/\s*$/)[0];
          input.setAttribute('placeholder', `${lead}${memoryCache[key]}${trail}`);
        }
      }
      if (observer && !cancelled) {
        observer.observe(rootEl, { childList: true, subtree: true });
      }
    };

    if (language === 'en') {
      restoreEnglish();
      setIsTranslating(false);
      return;
    }

    // Initial full-page translation
    translateDomPass();

    // Watch for route switches, modals, tabs, and dynamic chatbot replies
    observer = new MutationObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        translateDomPass();
      });
    });

    observer.observe(rootEl, { childList: true, subtree: true });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, isTranslating, t }}>
      {children}
      {isTranslating && language === 'si' && (
        <div className="lang-sync-toast" role="status" aria-live="polite" data-no-translate="true">
          <span className="lang-sync-spinner" aria-hidden="true" />
          <span>සිංහලට පරිවර්තනය වෙමින්...</span>
        </div>
      )}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

