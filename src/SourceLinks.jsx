import React from 'react';
import { learnSources } from './data/learnSources';
import { microsoft365Sources } from './data/microsoft365Sources';
import { broadcomSources } from './data/broadcomSources';
import { devopsClassicSources } from './data/devopsClassic';
import { sauvegardeSources } from './data/sauvegarde';

export default function SourceLinks({ ids = [] }) {
  const hasBroadcom = ids.some(id => broadcomSources[id]);
  const hasMicrosoft = ids.some(id => learnSources[id] || microsoft365Sources[id] || (sauvegardeSources[id] && sauvegardeSources[id].url.includes('learn.microsoft.com')));
  const hasClassic = ids.some(id => devopsClassicSources[id]);
  const hasVeeam = ids.some(id => sauvegardeSources[id]);
  const label = hasClassic ? 'Documentations officielles des outils' : hasVeeam ? (hasMicrosoft ? 'Références Veeam et Microsoft Learn' : 'Documentation officielle Veeam') : hasBroadcom ? (hasMicrosoft ? 'Références Microsoft Learn et Broadcom' : 'Références officielles Broadcom / VMware') : 'Références Microsoft Learn';
  return <div className="learn-source-links"><span>{label}</span>{[...new Set(ids)].map(id => {
    const source = learnSources[id] || microsoft365Sources[id] || broadcomSources[id] || devopsClassicSources[id] || sauvegardeSources[id];
    return source ? <a key={id} href={source.url}>{source.title}</a> : null;
  })}</div>;
}
