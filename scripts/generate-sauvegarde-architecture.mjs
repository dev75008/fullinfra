import { readFile, writeFile } from 'node:fs/promises';

// Texte vectoriel et icônes intégrées : le document reste autonome et net au zoom.
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const parts = [`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1800" viewBox="0 0 2400 1800" font-family="Segoe UI, Arial, sans-serif" role="img" aria-labelledby="title desc"><title id="title">Sauvegarde : architecture et protection des données</title><desc id="desc">Périmètre, politiques, tâches Veeam, dépôts, immuabilité, vérification et restauration.</desc><rect width="2400" height="1800" fill="#f4f8fb"/>`];
function rect(x,y,w,h,fill='#fff',stroke='#cbddeb') { parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}"/>`); }
function text(x,y,value,size=25,color='#173654',weight=400) { parts.push(`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}">${escape(value)}</text>`); }
async function icon(name,x,y,size=58) { const svg=await readFile(new URL(`../public/icons/microsoft/${name}.svg`,import.meta.url)); parts.push(`<image x="${x}" y="${y}" width="${size}" height="${size}" href="data:image/svg+xml;base64,${svg.toString('base64')}"/>`); }
function row(n,y,h,title,description) { rect(30,y,2340,h); rect(30,y,290,h,'#edf5fb','#edf5fb'); parts.push(`<circle cx="66" cy="${y+42}" r="19" fill="#0067b8"/>`); text(59,y+50,n,24,'#fff',700); title.forEach((line,i)=>text(98,y+48+i*35,line,29,'#173654',700)); description.forEach((line,i)=>text(52,y+h-65+i*30,line,24,'#526b82')); }
async function card(x,y,w,h,title,name,lines,color='#0067b8') { rect(x,y,w,h,'#f7fafc'); rect(x,y,w,52,color,color); await icon(name,x+13,y+10,32); text(x+58,y+36,title,28,'#fff',650); await icon(name,x+22,y+80,68); lines.forEach((line,i)=>text(x+110,y+99+i*37,line,25)); }

await icon('backup',35,25,70); text(125,80,'Sauvegarde',61,'#0b4876',700);
text(700,72,'Architecture, protection et restauration',42,'#173654',650);
text(700,112,'Politiques, dépôts Veeam Backup & Replication et immuabilité',27,'#526b82');

row(1,150,180,['Périmètre','et politiques'],['Ce qui doit être','protégé, et à quelle fin']);
for (const [i,[name,title,desc]] of [['m365-concept-database','Données','Bases et fichiers applicatifs'],['vm','Machines virtuelles','Systèmes et applications'],['files','Partages','Fichiers et dossiers'],['m365-microsoft365','Cloud','Charges hébergées dans Azure']].entries()) {
  const x=360+i*495;
  await icon(name,x+165,170,58);
  text(x+45,265,title,30,'#173654',650);
  text(x+45,305,desc,24,'#526b82');
}

row(2,350,310,['Tâches','et points'],['Une tâche produit','des points de restauration']);
await card(340,370,970,195,'Veeam : tâches de sauvegarde','backup',['Création depuis la console ou l’interface web','Points de restauration à vérifier et conserver']);
await card(1330,370,1020,195,'Sauvegarde Azure : service natif','azure',['Protection et restauration depuis Azure','Stratégies, sans infrastructure dédiée']);
text(365,612,'Une tâche produit des points de restauration : ce sont eux que l’on vérifie et que l’on restaure.',26,'#0067b8',600);
text(365,648,'Sauvegarde Azure protège les données ; la reprise après sinistre relève d’Azure Site Recovery.',26,'#0067b8',600);

row(3,680,300,['Dépôts','et supports'],['Où sont écrites','les copies de sauvegarde']);
await card(340,700,1120,240,'Dépôts de sauvegarde Veeam','storage',['Windows · Linux · dépôt renforcé','SMB (CIFS) · NFS','Chemins non imbriqués entre dépôts','Linux Veeam Appliance : dépôt immuable par défaut']);
await card(1500,700,850,240,'Coffres Azure','resource-group',['Entité de stockage Azure','Données et stratégies associées','Modèle ARM et contrôle RBAC','Redondance choisie à la création']);

row(4,1010,300,['Immuabilité','et intégrité'],['Protéger les copies','contre la suppression']);
await card(340,1030,700,240,'Sauvegarde immuable','m365-concept-shield',['Suppression impossible avant expiration','Dell Data Domain · StoreOnce','Stockage objet · scale-out','Fenêtre fixée au dépôt'],'#b3262b');
await card(1075,1030,700,240,'Dépôt renforcé','m365-concept-protection',['Serveur Linux dédié','Ni déplacement, ni modification','Copie autorisée pendant la fenêtre','Identifiants à usage unique'],'#b3262b');
await card(1810,1030,540,240,'Vérification' ,'availability',['SureBackup','N’importe quel point de restauration','Laboratoire virtuel et tests','Contrôle récurrent'],'#107c41');

row(5,1340,200,['Restauration','et reprise'],[]);
for (const [i,[title,name,lines,color]] of [['Restauration de fichiers','files',['Éléments sélectionnés','Pas un basculement complet'],'#0067b8'],['Reprise du service','availability',['Réplica Hyper-V · Site Recovery','Copie hors site nécessaire'],'#0067b8'],['Preuves et rapports','monitor',['Vérifications planifiées','Échecs suivis et rejoués'],'#0067b8'],['Automatisation','powershell',['Tâches et vérifications répétables','Journaux conservés'],'#0067b8']].entries()) {
  const x=340+i*505;
  rect(x,1360,485,160,'#f7fafc'); rect(x,1360,485,52,color,color);
  text(x+15,1395,title,25,'#fff',650);
  await icon(name,x+18,1430,48);
  lines.forEach((line,j)=>text(x+80,1434+j*32,line,22));
}

row(6,1580,120,['Parcours','d’une sauvegarde'],[]);
['Tâche','Point de restauration','Dépôt immuable','Vérification','Restauration testée'].forEach((label,i)=>{
  const x=340+i*430;
  parts.push(`<circle cx="${x+20}" cy="1621" r="20" fill="#0067b8"/>`);
  text(x+13,1629,i+1,24,'#fff',700);
  text(x+51,1630,label,25,'#173654',600);
  if(i<4) text(x+360,1660,'→',38,'#0078d4');
});

rect(30,1725,2340,45,'#0b4876','#0b4876');
text(52,1755,'L’immuabilité protège pendant sa fenêtre : elle ne remplace ni la copie hors site ni un test de restauration.',24,'#fff',600);
text(34,1792,'La règle 3-2-1-1-0 ajoute une copie inaltérable aux trois copies, deux supports et une copie hors site. Les durées et les options dépendent du produit et de sa version.',22,'#526b82');
parts.push('</svg>');
await writeFile(new URL('../public/sauvegarde-architecture.svg',import.meta.url),parts.join('\n'));
console.log('OK : infographie Sauvegarde, texte vectoriel Segoe UI.');
