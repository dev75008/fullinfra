# Mesure d'audience — Cloudflare Web Analytics

La mesure passe par le beacon Cloudflare Web Analytics, chargé uniquement quand un
jeton est fourni au build. Sans jeton, aucun script de mesure n'est injecté et le site
reste identique.

## Pourquoi ce choix

Le site est publié sur GitHub Pages, qui ne fournit aucun journal d'accès. Aucun outil
de mesure n'était chargé auparavant : il n'existe donc aucune donnée historique.

Cloudflare Web Analytics ne demande ni proxy DNS ni cookie, et fonctionne avec un
domaine DuckDNS pointé vers GitHub Pages. Les navigations internes de l'application
sont comptées automatiquement, y compris sur les pages prérendues.

## Mise en place

1. Dans le tableau de bord Cloudflare, ouvrir **Web Analytics**, puis **Add a site**.
2. Renseigner l'hôte `fullinfra.duckdns.org` et choisir **JS beacon** plutôt que
   l'installation automatique par proxy.
3. Copier le jeton du beacon.
4. Dans GitHub, **Settings** > **Secrets and variables** > **Actions**, créer le secret
   `CF_BEACON_TOKEN` avec ce jeton.
5. Relancer le workflow : `gh workflow run pages.yml`.

Le workflow transmet le secret au build sous le nom `VITE_CF_BEACON_TOKEN`. Vite
remplace la variable à la compilation, et `src/lib/analytics.js` injecte alors
`beacon.min.js` avec ce jeton.

## Vérification

Après déploiement, ouvrir le site et contrôler dans l'onglet Réseau deux requêtes :

- `static.cloudflareinsights.com/beacon.min.js`
- `cloudflareinsights.com/cdn-cgi/rum`

La seconde porte les pages vues. Les premières données apparaissent dans Cloudflare en
quelques minutes.

## Compteur public de visites

Le pied de page affiche un compteur entier, distinct de la mesure Cloudflare. Il est
hébergé chez Abacus, sous la clé `dev75008-fullinfra/visites`, et s'incrémente une fois
par navigateur et par jour : la date est mémorisée dans `localStorage` sous
`infralab:visit-day`. Un navigateur qui envoie Do Not Track n'est ni compté ni affiché.

Ce chiffre est public et approximatif. Il sert à montrer qu'il y a un lecteur, pas à
analyser le trafic : pas de pages, pas de sources, pas d'appareils. Pour la vraie
mesure, lire Cloudflare Web Analytics.

## Ce que l'outil mesure

- Pages vues, visiteurs, pays, sources de référence, navigateurs et appareils.
- Aucun cookie, pas de profil persistant.

## Ce que l'outil ne donne pas

- Pas de données rétroactives : la mesure commence au déploiement de ce code.
- Les bloqueurs de publicité et certains réglages de confidentialité réduisent le
  nombre de visites comptées ; l'écart est normal.
- Pas de suivi d'événements personnalisés : c'est une mesure de trafic, pas une mesure
  de comportement.
