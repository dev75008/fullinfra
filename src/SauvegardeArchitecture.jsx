import React from 'react';
import SourceLinks from './SourceLinks';
import './microsoft365-dependencies.css';

export default function SauvegardeArchitecture() {
  const image = `${import.meta.env.BASE_URL}sauvegarde-architecture.svg?v=1`;
  return <section id="sauvegarde-architecture" className="dependency-infographic supplied-infographic" aria-labelledby="sauvegarde-architecture-title">
    <header><h2 id="sauvegarde-architecture-title">Sauvegarde : architecture, protection et restauration</h2><p>Du périmètre protégé aux points de restauration : tâches, dépôts, immuabilité, vérification et reprise.</p></header>
    <figure onClickCapture={event => { event.preventDefault(); event.stopPropagation(); }} onDoubleClickCapture={event => { event.preventDefault(); event.stopPropagation(); }}><img draggable={false} className="m365-architecture-image" src={image} width="2400" height="1800" alt="Architecture de sauvegarde : périmètre protégé, tâches Veeam et Sauvegarde Azure, dépôts et coffres, immuabilité et dépôt renforcé, vérification, restauration, reprise et automatisation."/><figcaption>Texte vectoriel en Segoe UI, net au zoom. Les durées d’immuabilité, les options de dépôt et les fonctions disponibles dépendent du produit et de sa version : consultez les références avant de configurer une politique.</figcaption></figure>
    <details className="infographic-transcript"><summary>Lire le résumé de l’infographie</summary><ol>
      <li>Le périmètre couvre les données applicatives, les machines virtuelles, les partages et les charges hébergées dans Azure.</li>
      <li>Une tâche de sauvegarde produit des points de restauration : ce sont eux que l’on vérifie, conserve et restaure.</li>
      <li>Les copies sont écrites dans des dépôts — Windows, Linux, dépôt renforcé, SMB, NFS — ou dans des coffres Azure. Deux dépôts ne doivent pas avoir de chemins imbriqués.</li>
      <li>L’immuabilité interdit la suppression pendant une fenêtre fixée au dépôt. Le dépôt renforcé est un serveur Linux où les fichiers ne peuvent être ni déplacés, ni modifiés, ni supprimés, mais peuvent être copiés.</li>
      <li>SureBackup vérifie la récupération d’un point de restauration donné : un test réussi ne prouve pas que tous les points le sont.</li>
      <li>La règle 3-2-1-1-0 ajoute une copie inaltérable aux trois copies, deux supports et une copie hors site, avec zéro erreur de restauration vérifiée.</li>
    </ol></details>
    <SourceLinks ids={['veeam-repository','veeam-hardened','veeam-surebackup','backup-azure-overview']}/>
  </section>;
}
