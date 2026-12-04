// Rubrique Réseau : du poste au service, segmentation, services réseau et accès distant.
// Chaque affirmation s'appuie sur une référence Microsoft Learn déjà auditée.
export const reseauTopics = [
  { id:'chemin', title:'Lire le chemin d’un flux', icon:'network', sourceIds:['ip-subnets','ports'], points:[
    'Le chemin se lit par couches : la trame reste sur le lien local, le paquet IP est routé, puis le port TCP ou UDP désigne le service visé.',
    'La vue d’ensemble des services et exigences de ports de Windows Server recense, rôle par rôle, les ports et protocoles à ouvrir.',
    'Acheminer et autoriser sont deux décisions distinctes : une route peut exister alors qu’un filtre bloque le port.',
    'Une résolution de nom réussie et un port joignable se vérifient séparément, même lorsque l’utilisateur ne voit qu’une seule panne.',
  ], example:'Un navigateur qui affiche une erreur alors que le ping répond peut échouer sur le port, sur le filtre ou sur le nom : ces contrôles se traitent l’un après l’autre.' },
  { id:'segmentation', title:'Segmentation et filtrage dans Azure', icon:'vlan', sourceIds:['ip-planning','nsg'], points:[
    'Dans Azure, un réseau virtuel découpe son espace en sous-réseaux ; chaque sous-réseau IPv4 réserve cinq adresses qui ne sont pas attribuées aux ressources.',
    'Un groupe de sécurité réseau filtre le trafic entrant et sortant ; il s’associe à un sous-réseau, à une carte réseau, ou aux deux.',
    'Ses règles se lisent par priorité croissante, de 100 à 4096 : la première correspondance s’applique et arrête l’évaluation.',
    'Les règles par défaut placées à 65000 et au-delà autorisent le réseau virtuel puis refusent le reste ; elles se remplacent, elles ne se suppriment pas.',
  ], example:'Une règle d’autorisation en priorité 200 rend inutile une règle de refus en 500 pour le même flux : c’est l’ordre qui décide, pas l’intention.' },
  { id:'routage', title:'Routage, passerelle et chemin de retour', icon:'route', sourceIds:['ip-subnets','ip-commands'], points:[
    'Une destination du même sous-réseau est jointe directement ; une destination distante suit la route la plus spécifique de la table.',
    'La passerelle par défaut sert lorsqu’aucune route plus précise ne correspond à la destination.',
    'Le chemin de retour doit exister : un routeur qui ne connaît pas le réseau source laisse la session sans réponse.',
    'Get-NetRoute liste les routes, et Get-NetIPConfiguration affiche l’adresse, le préfixe et la passerelle de chaque interface.',
  ], example:'Un serveur joignable depuis son propre segment peut rester muet depuis un autre site si le routeur distant ignore son sous-réseau.' },
  { id:'dhcp', title:'DHCP : baux, réservations et options', icon:'schedule', sourceIds:['dhcp','ip-dhcp-diagnostic'], points:[
    'Le serveur DHCP loue une adresse prise dans un pool ; une adresse libérée retourne au pool pour être réattribuée.',
    'Le bail transporte aussi des options : routeur par défaut, serveurs DNS et nom de domaine.',
    'Une réservation fixe l’adresse d’un client identifié, tout en laissant le poste en configuration automatique.',
    'Un agent de relais DHCP transmet les messages depuis un sous-réseau qui n’héberge pas de serveur DHCP.',
  ], example:'Une adresse en 169.254.x.x signale l’absence de bail : contrôlez l’étendue, le relais et l’autorisation du serveur avant de toucher au poste.' },
  { id:'dns', title:'DNS : noms, zones et résolution privée', icon:'dns-local', sourceIds:['dns','private-dns'], points:[
    'Le DNS traduit un nom en adresse IP ; il ne route pas le trafic et n’ouvre aucun port.',
    'Les enregistrements A portent une adresse IPv4, les enregistrements AAAA une adresse IPv6.',
    'Le DNS privé Azure résout les noms des machines d’un réseau virtuel dans les zones privées liées à ce réseau.',
    'L’intégration DHCP-DNS met à jour l’enregistrement lorsqu’un bail est attribué ou renouvelé.',
  ], example:'Un service qui répond par son adresse IP mais pas par son nom désigne la résolution, pas le routage ni le pare-feu.' },
  { id:'filtrage', title:'Pare-feu : profils, règles et portée', icon:'firewall', sourceIds:['firewall','az-firewall'], points:[
    'Le Pare-feu Windows filtre le trafic entrant et sortant sur l’hôte : par défaut il bloque l’entrant non sollicité et autorise le sortant.',
    'Trois profils coexistent : domaine, privé et public ; le profil public s’applique par défaut à un réseau non identifié.',
    'Une règle peut cibler un programme, des adresses, un protocole, des ports, un type d’interface ou des messages ICMP.',
    'Pare-feu Azure filtre au niveau du réseau virtuel : ouvrir un port côté Azure ne dispense pas de la règle du système invité.',
  ], example:'Une application qui fonctionne en local et échoue depuis le réseau interroge le profil actif avant la règle elle-même.' },
  { id:'repartition', title:'Répartition et publication du trafic', icon:'loadbalancer', sourceIds:['loadbalancer','appgateway'], points:[
    'Azure Load Balancer répartit le trafic TCP et UDP de couche 4 selon des règles et des sondes d’intégrité.',
    'Un équilibreur public reçoit le trafic Internet et peut aussi fournir la sortie ; un équilibreur interne reste dans le réseau virtuel.',
    'La référence Standard est fermée aux connexions entrantes par défaut : un groupe de sécurité réseau doit autoriser le flux.',
    'Application Gateway travaille en couche 7 : routage par chemin d’URL, arrêt TLS et WAF, là où Load Balancer reste au transport.',
  ], example:'Un pool sans sonde adaptée continue de recevoir du trafic alors que l’instance ne répond plus sur le port applicatif.' },
  { id:'acces-distant', title:'Accès distant et connectivité hybride', icon:'vpn-local', sourceIds:['az-vpn','expressroute'], points:[
    'Passerelle VPN Azure établit des tunnels chiffrés via l’Internet public : site à site en IPsec/IKE, point à site en SSTP, IKEv2 ou OpenVPN.',
    'Plusieurs connexions sur une même passerelle VPN partagent sa bande passante.',
    'ExpressRoute passe par un fournisseur de connectivité et n’emprunte pas l’Internet public ; il échange les routes en BGP, en couche 3.',
    'Un circuit ExpressRoute comporte deux connexions vers deux routeurs Microsoft ; la résilience maximale recommande deux circuits dans deux emplacements.',
  ], example:'Un tunnel VPN site à site peut servir de chemin de basculement sécurisé à un circuit ExpressRoute : les deux se combinent.' },
];

// Sous-rubrique : vérifier un chemin avant d’accuser le service.
export const reseauVerification = [
  { id:'ordre', title:'L’ordre des contrôles', icon:'checklist', sourceIds:['ip-commands','ports'], points:[
    'Commencez par l’interface et son adresse, puis le préfixe et la passerelle, puis la route vers la destination.',
    'Contrôlez ensuite la résolution du nom, puis l’accès au port du service : chaque étape peut échouer seule.',
    'Un ping refusé ne démontre pas qu’un service est arrêté : le test de port et le test de nom restent distincts.',
  ] },
  { id:'commandes', title:'Commandes de diagnostic', icon:'diagnostics', sourceIds:['ip-commands'], points:[
    'Get-NetIPConfiguration et Get-NetIPAddress consultent la configuration de l’interface.',
    'Get-NetRoute affiche la table de routage de la machine.',
    'Test-NetConnection vérifie une connexion TCP vers une destination et un port choisis.',
  ] },
];
