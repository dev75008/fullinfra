import React, { useEffect, useRef } from 'react';
import { readVisitCount } from './lib/visitCounter';

/**
 * Compteur public de visites en pied de page.
 *
 * Le noeud est rendu vide et masque au prerendu comme a l'hydratation, puis
 * rempli directement en DOM une fois le compteur disponible. Pas d'etat React :
 * le rendu prerendu reste identique, et aucun avertissement d'hydratation ou
 * d'act() n'est emis dans les tests.
 */
export default function VisitCount() {
  const nodeRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    readVisitCount({ signal: controller.signal })
      .then(value => {
        const node = nodeRef.current;
        if (cancelled || !node || typeof value !== 'number') return;
        node.textContent = `${new Intl.NumberFormat('fr-FR').format(value)} visites`;
        node.hidden = false;
      })
      .catch(() => {
        /* compteur injoignable : le span reste masque */
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return <span ref={nodeRef} className="visit-count" aria-live="polite" hidden />;
}
