const ABACUS = 'https://abacus.jasoncameron.dev';
const COUNTER = 'dev75008-fullinfra/visites';
const DAY_KEY = 'infralab:visit-day';

/**
 * Retourne le stockage local du navigateur, ou null s'il est indisponible.
 *
 * Le `localStorage` global de Node (>= 22) n'est pas celui de la page et emet un
 * avertissement experimental a la lecture : on passe toujours par `window`.
 */
function browserStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Lit le compteur public de visites et l'incremente une fois par navigateur et
 * par jour, comme le compteur du site IA•News.
 *
 * Le compteur est un simple entier heberge chez Abacus : il ne remplace pas la
 * mesure Cloudflare, il donne un chiffre public en pied de page. Un navigateur
 * qui envoie Do Not Track n'est pas compte du tout, et un environnement de test
 * (jsdom) ne contacte jamais le service.
 *
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<number | null>} valeur courante, ou null si indisponible
 */
export async function readVisitCount({ signal } = {}) {
  if (typeof navigator === 'undefined') return null;
  if (navigator.doNotTrack === '1') return null;
  if (/jsdom/i.test(navigator.userAgent || '')) return null;

  const storage = browserStorage();
  const today = new Date().toISOString().slice(0, 10);
  let alreadyCounted = false;
  try {
    alreadyCounted = storage?.getItem(DAY_KEY) === today;
  } catch {
    alreadyCounted = false;
  }

  const action = alreadyCounted ? 'get' : 'hit';
  const response = await fetch(`${ABACUS}/${action}/${COUNTER}`, { signal, cache: 'no-store' });
  if (!response.ok) return null;

  const payload = await response.json();
  if (typeof payload?.value !== 'number') return null;

  if (!alreadyCounted) {
    try {
      storage?.setItem(DAY_KEY, today);
    } catch {
      /* stockage indisponible : le compteur reste lisible, sans garde journaliere */
    }
  }

  return payload.value;
}
