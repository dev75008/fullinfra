import { readFile, writeFile } from 'node:fs/promises';

// Texte vectoriel et icônes intégrées : le document reste autonome et net au zoom.
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const parts = [`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1800" viewBox="0 0 2400 1800" font-family="Segoe UI, Arial, sans-serif" role="img" aria-labelledby="title desc"><title id="title">Réseau : chemins, noms, filtres et accès distant</title><desc id="desc">Adressage, routage, segmentation, DHCP et DNS, filtrage, répartition du trafic, VPN et ExpressRoute.</desc><rect width="2400" height="1800" fill="#f4f8fb"/>`];
function rect(x,y,w,h,fill='#fff',stroke='#cbddeb') { parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}"/>`); }
function text(x,y,value,size=25,color='#173654',weight=400) { parts.push(`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}">${escape(value)}</text>`); }
async function icon(name,x,y,size=58) { const svg=await readFile(new URL(`../public/icons/microsoft/${name}.svg`,import.meta.url)); parts.push(`<image x="${x}" y="${y}" width="${size}" height="${size}" href="data:image/svg+xml;base64,${svg.toString('base64')}"/>`); }
function row(n,y,h,title,description) { rect(30,y,2340,h); rect(30,y,290,h,'#edf5fb','#edf5fb'); parts.push(`<circle cx="66" cy="${y+42}" r="19" fill="#0067b8"/>`); text(59,y+50,n,24,'#fff',700); title.forEach((line,i)=>text(98,y+48+i*35,line,29,'#173654',700)); description.forEach((line,i)=>text(52,y+h-65+i*30,line,24,'#526b82')); }
async function card(x,y,w,h,title,name,lines,color='#0067b8') { rect(x,y,w,h,'#f7fafc'); rect(x,y,w,52,color,color); await icon(name,x+13,y+10,32); text(x+58,y+36,title,27,'#fff',650); await icon(name,x+22,y+80,68); lines.forEach((line,i)=>text(x+110,y+99+i*37,line,25)); }

await icon('vnet',35,25,70);
text(125,80,'Réseau',61,'#0b4876',700);
text(560,72,'Du poste au service : chemins, noms et filtres',42,'#173654',650);
text(560,112,'Adressage, segmentation, services réseau et accès distant',27,'#526b82');

row(1,150,190,['Les repères','d’un flux'],['Une configuration IP','cohérente par interface']);
for (const [i,[name,title,desc]] of [['vnet','Adresse et préfixe','Interface et sous-réseau'],['gateway','Passerelle','Joindre les autres réseaux'],['dns','Serveur DNS','Traduire un nom en adresse'],['availability','Port et protocole','TCP, UDP, ICMP']].entries()) {
  const x=360+i*495;
  await icon(name,x+165,178,58);
  text(x+45,268,title,30,'#173654',650);
  text(x+45,306,desc,24,'#526b82');
}

row(2,360,210,['Du poste','au service'],['Cinq contrôles,','dans cet ordre']);
['Poste','Adresse','Route','Nom (DNS)','Filtre','Service'].forEach((label,i)=>{
  const x=350+i*330;
  parts.push(`<circle cx="${x+22}" cy="432" r="22" fill="#0067b8"/>`);
  text(x+14,441,i+1,25,'#fff',700);
  text(x+56,441,label,26,'#173654',600);
  if(i<5) text(x+286,492,'→',38,'#0078d4');
});
text(360,536,'Acheminer et autoriser restent deux décisions distinctes : une route peut exister alors qu’un filtre bloque le port.',25,'#526b82');

row(3,590,250,['Segmenter','le réseau'],['Sous-réseaux, filtres','et plan d’adressage']);
await card(340,610,500,210,'Sous-réseau','vnet',['Découpe l’espace adressable','Azure : 5 adresses réservées','Chevauchement à éviter']);
await card(865,610,500,210,'Groupe de sécurité','nsg',['Règles entrantes et sortantes','Priorité 100 à 4096','Première correspondance']);
await card(1390,610,500,210,'Routage','gateway',['Route la plus spécifique','Passerelle par défaut','Chemin de retour requis']);
await card(1915,610,455,210,'Plan d’adressage','resource-group',['Usage de chaque segment','Réservations documentées','Adresse fixe hors plage']);

row(4,860,250,['Services','réseau'],['Bail DHCP, résolution','DNS et répartition']);
await card(340,880,500,210,'DHCP','vnet',['Bail pris dans un pool','Options : routeur, DNS','Relais entre sous-réseaux']);
await card(865,880,500,210,'DNS','dns',['A : IPv4 · AAAA : IPv6','Zones et enregistrements','UDP et TCP 53']);
await card(1390,880,500,210,'DNS privé Azure','dns',['Zones privées','Liées au réseau virtuel','Résolution interne']);
await card(1915,880,455,210,'Équilibrage','loadbalancer',['Couche 4 : TCP et UDP','Sondes d’intégrité','Public ou interne']);

row(5,1130,250,['Filtrer','et publier'],['Hôte, réseau virtuel','et couche applicative']);
await card(340,1150,500,210,'Pare-feu Windows','firewall',['Bloque l’entrant non sollicité','Profils : domaine, privé, public','Autorise le sortant par défaut']);
await card(865,1150,500,210,'Pare-feu Azure','firewall',['Filtre au niveau réseau','Règles et stratégies','Ne remplace pas l’hôte']);
await card(1390,1150,500,210,'Load Balancer','loadbalancer',['Couche 4','Standard fermé par défaut','NSG requis']);
await card(1915,1150,455,210,'Application Gateway','appgateway',['Couche 7 : HTTP/HTTPS','Arrêt TLS et WAF','Routage par chemin']);

row(6,1400,270,['Accès','distant'],['Site à site, point à site','et connexion privée']);
await card(340,1420,500,230,'Passerelle VPN','gateway',['Site à site : IPsec/IKE','Point à site : SSTP, IKEv2, OpenVPN','Bande passante partagée']);
await card(865,1420,500,230,'ExpressRoute','private-endpoint',['Hors Internet public','Couche 3, routes BGP','Deux connexions par circuit']);
await card(1390,1420,500,230,'Résilience','availability',['Deux circuits, deux sites','Rester joignable malgré une panne','Gestes à tester, pas à supposer']);
await card(1915,1420,455,230,'Diagnostic','monitor',['Get-NetIPConfiguration','Get-NetRoute','Test-NetConnection']);

rect(30,1715,2340,55,'#0b4876','#0b4876');
text(52,1751,'Routage ≠ autorisation',25,'#fff',600);
text(620,1751,'DNS ≠ routage · Nom résolu ≠ port ouvert',25,'#fff',600);
text(1580,1751,'Filtrer à l’hôte, dans le réseau virtuel, ou au niveau applicatif',25,'#fff',600);
text(34,1792,'Les réservations d’adresses, les ports requis et les fonctions disponibles dépendent du produit et de sa version. Vérifiez les références avant de configurer.',22,'#526b82');
parts.push('</svg>');
const target = new URL('../public/reseau-architecture.svg',import.meta.url);
const svg = parts.join('\n');
if (process.argv.includes('--check')) {
  if (await readFile(target,'utf8') !== svg) throw new Error('Régénérez l’infographie Réseau après modification.');
} else await writeFile(target,svg);
console.log('OK : infographie Réseau synchronisée, texte vectoriel Segoe UI.');
