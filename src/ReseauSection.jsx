import React from 'react';
import { Link } from 'react-router-dom';
import TechnologyIcon from './TechnologyIcon';
import SourceLinks from './SourceLinks';
import ReseauArchitecture from './ReseauArchitecture';
import { reseauTopics, reseauVerification } from './data/reseau';
import './network-addressing.css';

export default function ReseauSection() {
  return <>
    <ReseauArchitecture/>
    <section id="reseau-details" className="addressing-details" aria-labelledby="reseau-details-title">
      <h2 id="reseau-details-title">Huit domaines, expliqués par points</h2>
      <div className="addressing-topic-grid">
        {reseauTopics.map((topic, index) => <article key={topic.id} id={`reseau-${topic.id}`}>
          <div className="addressing-topic-heading"><TechnologyIcon name={topic.icon} size={32}/><span>{String(index + 1).padStart(2, '0')}</span></div>
          <h3>{topic.title}</h3>
          <ul>{topic.points.map(point => <li key={point}>{point}</li>)}</ul>
          <p className="devops-example"><strong>Exemple concret :</strong> {topic.example}</p>
          <SourceLinks ids={topic.sourceIds}/>
        </article>)}
      </div>
    </section>
    <section id="reseau-verification" className="addressing-details" aria-labelledby="reseau-verification-title">
      <h2 id="reseau-verification-title">Sous-rubrique : vérifier un chemin</h2>
      <p>Une panne réseau se cherche dans un ordre stable : interface et adresse, route, nom, puis port du service. Ces commandes consultent la configuration ; elles ne la modifient pas.</p>
      <div className="addressing-topic-grid">
        {reseauVerification.map(topic => <article key={`verification-${topic.id}`}>
          <div className="addressing-topic-heading"><TechnologyIcon name={topic.icon} size={32}/></div>
          <h3>{topic.title}</h3>
          <ul>{topic.points.map(point => <li key={point}>{point}</li>)}</ul>
          <SourceLinks ids={topic.sourceIds}/>
        </article>)}
      </div>
      <pre><code>{'Get-NetIPConfiguration\nGet-NetRoute\nTest-NetConnection'}</code></pre>
      <p><Link className="button secondary" to="/windows-server#branche-reseau">Voir la branche réseau de Windows Server</Link></p>
    </section>
  </>;
}
