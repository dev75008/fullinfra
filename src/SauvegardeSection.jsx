import React from 'react';
import { Link } from 'react-router-dom';
import TechnologyIcon from './TechnologyIcon';
import SourceLinks from './SourceLinks';
import SauvegardeArchitecture from './SauvegardeArchitecture';
import { sauvegardeTopics } from './data/sauvegarde';
import './network-addressing.css';

export default function SauvegardeSection() {
  const immuable = sauvegardeTopics.filter(topic => ['depot-renforce', 'immutabilite'].includes(topic.id));
  return <>
    <SauvegardeArchitecture/>
    <section id="sauvegarde-details" className="addressing-details" aria-labelledby="sauvegarde-details-title">
      <h2 id="sauvegarde-details-title">Huit domaines, expliqués par points</h2>
      <div className="addressing-topic-grid">
        {sauvegardeTopics.map((topic, index) => <article key={topic.id} id={`sauvegarde-${topic.id}`}>
          <div className="addressing-topic-heading"><TechnologyIcon name={topic.icon} size={32}/><span>{String(index + 1).padStart(2, '0')}</span></div>
          <h3>{topic.title}</h3>
          <ul>{topic.points.map(point => <li key={point}>{point}</li>)}</ul>
          <p className="devops-example"><strong>Exemple concret :</strong> {topic.example}</p>
          <SourceLinks ids={topic.sourceIds}/>
        </article>)}
      </div>
    </section>
    <section id="sauvegarde-immutable" className="addressing-details" aria-labelledby="sauvegarde-immutable-title">
      <h2 id="sauvegarde-immutable-title">Sous-rubrique : sauvegarde immuable</h2>
      <p>L’immuabilité transforme une sauvegarde en donnée non supprimable pendant une durée fixée. Elle se configure au niveau du dépôt, pas de la tâche : c’est donc un choix d’architecture, à décider avec la politique de rétention.</p>
      <div className="addressing-topic-grid">
        {immuable.map(topic => <article key={`immutable-${topic.id}`}>
          <h3>{topic.title}</h3>
          <ul>{topic.points.map(point => <li key={point}>{point}</li>)}</ul>
          <SourceLinks ids={topic.sourceIds}/>
        </article>)}
      </div>
      <p><Link className="button secondary" to="/sauvegarde/veeam-depot-immuable">Lire le guide sur la sauvegarde immuable</Link></p>
    </section>
  </>;
}
