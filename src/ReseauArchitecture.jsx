import React from 'react';
import SourceLinks from './SourceLinks';
import './microsoft365-dependencies.css';

export default function ReseauArchitecture() {
  const image = `${import.meta.env.BASE_URL}reseau-architecture.svg?v=1`;
  return <section id="reseau-architecture" className="dependency-infographic supplied-infographic" aria-labelledby="reseau-architecture-title">
    <header><h2 id="reseau-architecture-title">Réseau : chemins, noms, filtres et accès distant</h2><p>Du poste au service : adressage, segmentation, services réseau, filtrage, répartition et connectivité hybride.</p></header>
    <figure onClickCapture={event => { event.preventDefault(); event.stopPropagation(); }} onDoubleClickCapture={event => { event.preventDefault(); event.stopPropagation(); }}><img draggable={false} className="m365-architecture-image" src={image} width="2400" height="1800" alt="Architecture réseau : adresse et préfixe, route, résolution DNS, filtrage, sous-réseaux, DHCP et DNS, équilibrage, VPN, ExpressRoute et diagnostic."/><figcaption>Texte vectoriel en Segoe UI, net au zoom. Les réservations d’adresses, les ports requis et les fonctions disponibles dépendent du produit et de sa version : consultez les références avant de configurer.</figcaption></figure>
    <details className="infographic-transcript"><summary>Lire le résumé de l’infographie</summary><ol>
      <li>Un flux se lit par couches : lien local, adressage IP, puis port TCP ou UDP du service visé.</li>
      <li>La table de routage choisit la route la plus spécifique ; la passerelle par défaut ne sert qu’à défaut de route plus précise.</li>
      <li>DHCP attribue un bail et des options — passerelle, DNS, nom de domaine — tandis que le DNS traduit un nom en adresse.</li>
      <li>Le filtrage s’exerce à plusieurs niveaux : Pare-feu Windows sur l’hôte, groupe de sécurité réseau et Pare-feu Azure dans Azure.</li>
      <li>Load Balancer répartit le trafic de couche 4, Application Gateway traite le web en couche 7 et arrête le TLS.</li>
      <li>Passerelle VPN emprunte l’Internet public, ExpressRoute passe par un fournisseur de connectivité hors Internet public.</li>
    </ol></details>
    <SourceLinks ids={['ip-subnets','nsg','dhcp','dns','firewall','loadbalancer','expressroute']}/>
  </section>;
}
