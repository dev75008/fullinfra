// Rubrique Sauvegarde : politiques, Veeam Backup & Replication, sauvegarde immuable.
export const sauvegardeSources = {
  'veeam-immutability': { title:'Immutabilité des fichiers de sauvegarde (Veeam)', url:'https://helpcenter.veeam.com/docs/backup/vsphere/immutability.html' },
  'veeam-repository': { title:'Dépôts de sauvegarde (Veeam)', url:'https://helpcenter.veeam.com/docs/backup/vsphere/backup_repository.html' },
  'veeam-hardened': { title:'Dépôt renforcé (Veeam)', url:'https://helpcenter.veeam.com/docs/backup/vsphere/hardened_repository.html' },
  'veeam-surebackup': { title:'SureBackup : vérification des sauvegardes (Veeam)', url:'https://helpcenter.veeam.com/docs/backup/vsphere/surebackup_recovery_verification.html' },
  'veeam-backup-job': { title:'Créer des tâches de sauvegarde (Veeam)', url:'https://helpcenter.veeam.com/docs/backup/vsphere/backup_job.html' },
  'backup-azure-overview': { title:'Qu’est-ce que Sauvegarde Azure ?', url:'https://learn.microsoft.com/fr-fr/azure/backup/backup-overview' },
  'backup-azure-vault': { title:'Présentation des coffres de Sauvegarde Azure', url:'https://learn.microsoft.com/fr-fr/azure/backup/backup-vault-overview' },
  'veeam-321-rule': { title:'La règle du 3-2-1 de la sauvegarde expliquée (Veeam)', url:'https://www.veeam.com/fr/blog/321-backup-rule.html' },
};

export const sauvegardeTopics = [
  { id:'perimetre', title:'Ce que la sauvegarde doit couvrir', icon:'backup', sourceIds:['backup-azure-overview'], points:[
    'Sauvegarde Azure est un service natif qui protège des données et permet de les restaurer depuis Azure, sans déployer ni gérer une infrastructure de sauvegarde dédiée.',
    'La protection s’appuie sur des stratégies et couvre des charges de travail hébergées dans Azure comme des environnements locaux.',
    'Sauvegarde Azure traite la protection des données ; la reprise après sinistre et l’orchestration du basculement relèvent d’Azure Site Recovery.',
    'Le périmètre cité par Microsoft comprend les machines virtuelles Azure, le stockage Blob, les serveurs protégés via MARS ou MABS et les bases PostgreSQL.',
  ], example:'Une équipe qui sauvegarde ses machines virtuelles et son stockage Blob avec Sauvegarde Azure ne doit pas attendre de ce service le basculement orchestré d’un site : c’est le rôle d’Azure Site Recovery.' },
  { id:'depots', title:'Dépôts de sauvegarde', icon:'storage-local', sourceIds:['veeam-repository'], points:[
    'Un dépôt de sauvegarde est l’emplacement de stockage où Veeam conserve les fichiers de sauvegarde, les copies de machines virtuelles et les métadonnées des machines répliquées.',
    'Le stockage directement attaché peut être un serveur Windows, un serveur Linux, un dépôt renforcé, un partage SMB (CIFS) ou un partage NFS.',
    'Deux dépôts ne doivent pas être configurés avec des chemins imbriqués, c’est-à-dire un chemin de dépôt contenu dans le chemin d’un autre dépôt.',
    'Les serveurs de sauvegarde Linux déployés depuis l’ISO Veeam Software Appliance jouent par défaut le rôle de dépôt immuable.',
  ], example:'Sur un site unique, un dépôt Windows accueille les sauvegardes courantes et un dépôt renforcé Linux porte la copie immuable, avec deux chemins distincts et non imbriqués.' },
  { id:'depot-renforce', title:'Dépôt renforcé', icon:'shield', sourceIds:['veeam-hardened'], points:[
    'Le dépôt renforcé repose sur un serveur Linux ajouté à l’infrastructure de sauvegarde pour protéger les fichiers contre les activités malveillantes ou les actions non prévues.',
    'Lors de l’ajout, on fixe la durée pendant laquelle les fichiers de sauvegarde doivent rester immuables.',
    'Pendant cette période, les fichiers stockés dans ce dépôt ne peuvent être ni déplacés, ni modifiés, ni supprimés ; ils peuvent en revanche être copiés.',
    'Veeam communique avec ce dépôt à l’aide de certificats auto-signés SHA256RSA à clé RSA de 2048 bits, et aucun autre rôle que proxy VMware en mode réseau ne peut lui être associé.',
  ], example:'Le dépôt renforcé se paramètre à l’ajout du serveur Linux : la durée d’immuabilité et la méthode d’authentification sont choisies à cette étape, pas après coup.' },
  { id:'immutabilite', title:'Sauvegarde immuable', icon:'archive', sourceIds:['veeam-immutability','veeam-hardened'], points:[
    'L’immuabilité interdit la suppression des données d’un dépôt pendant une période déterminée, afin de les protéger contre les attaques, les activités malveillantes et les actions nuisibles.',
    'Une fois l’immuabilité activée, Veeam ne prend pas en charge la suppression d’une sauvegarde immuable avant sa date d’expiration.',
    'Elle peut être activée pour Dell Data Domain, le dépôt renforcé, HPE StoreOnce, les dépôts de stockage objet et les dépôts de sauvegarde d’échelle (scale-out).',
    'L’authentification du dépôt renforcé peut reposer sur des certificats, recommandés lorsque Kerberos est désactivé ou indisponible, ou sur des identifiants à usage unique servant au seul déploiement de Veeam Data Mover et jamais stockés.',
  ], example:'Après un rançongiciel, une sauvegarde encore dans sa période d’immuabilité ne peut pas être supprimée depuis une console compromise : la fenêtre d’expiration est donc un choix de sécurité, pas un réglage de confort.' },
  { id:'verification', title:'Vérifier les points de restauration', icon:'checklist', sourceIds:['veeam-surebackup'], points:[
    'SureBackup est la technologie Veeam qui teste les sauvegardes d’une machine et vérifie que les données peuvent être récupérées.',
    'La vérification porte sur un point de restauration précis : n’importe quel point d’une machine sauvegardée peut être contrôlé, pas seulement le dernier.',
    'La vérification combine des tests de récupération, un laboratoire virtuel et une tâche SureBackup, avec une vérification manuelle possible.',
    'Un test réussi valide la récupération du point contrôlé ; il ne dispense ni de vérifier les autres points ni de suivre la capacité de restauration dans le temps.',
  ], example:'Une sauvegarde présente mais jamais restaurée reste une hypothèse : programmer une vérification SureBackup transforme cette hypothèse en preuve sur un point de restauration donné.' },
  { id:'coffres-azure', title:'Coffres de sauvegarde Azure', icon:'storage', sourceIds:['backup-azure-vault'], points:[
    'Un coffre de sauvegarde est une entité de stockage Azure qui héberge les données de sauvegarde de charges de travail récentes prises en charge par Sauvegarde Azure.',
    'Le coffre contient aussi les stratégies de sauvegarde associées aux ressources protégées.',
    'Les coffres de sauvegarde reposent sur le modèle Azure Resource Manager et prennent en charge le contrôle d’accès Azure RBAC.',
    'La redondance de stockage se choisit à la création du coffre, et le chiffrement peut s’appuyer sur des clés gérées par la plateforme.',
  ], example:'Deux coffres dans deux régions avec des redondances différentes ne protègent pas de la même façon : le choix se fait à la création et conditionne la restauration possible.' },
  { id:'isolation-azure', title:'Isolation des données de sauvegarde', icon:'permissions', sourceIds:['backup-azure-vault'], points:[
    'Les données de sauvegarde stockées en coffre résident dans un abonnement et un locataire gérés par Microsoft.',
    'Les utilisateurs externes ou invités n’ont pas d’accès direct à ce stockage ni à son contenu.',
    'Cette isolation vise à permettre la récupération même si les serveurs de production et de sauvegarde sont compromis.',
    'Trois rôles intégrés servent à gérer les points de récupération, et Azure RBAC restreint les sauvegardes et restaurations à ces rôles.',
  ], example:'Un compte administrateur de l’abonnement de production ne doit pas suffire à supprimer les sauvegardes : l’isolation et les rôles dédiés visent précisément ce scénario.' },
  { id:'taches-veeam', title:'Tâches et points de restauration', icon:'schedule', sourceIds:['veeam-backup-job'], points:[
    'Les tâches de sauvegarde Veeam Backup & Replication se créent depuis la console ou depuis l’interface web.',
    'Une tâche produit des points de restauration : ce sont eux que l’on vérifie, que l’on conserve et que l’on restaure, pas la tâche elle-même.',
    'La durée d’immuabilité est fixée au niveau du dépôt, pas au niveau de la tâche : deux tâches écrivant dans le même dépôt partagent la même fenêtre.',
    'Un dépôt par usage — sauvegarde courante, copie immuable, archivage — facilite la lecture des politiques et des durées de conservation.',
  ], example:'Une tâche quotidienne vers un dépôt immuable de quatorze jours produit des points de restauration protégés pendant quatorze jours ; la rétention applicative reste une décision distincte.' },
];
