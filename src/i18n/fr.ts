// French (France) copy. See en.ts for how the strings, `Html` keys and {tokens} work.

import type { Messages } from './en';

export const fr: Messages = {
  site: {
    skip: 'Aller au contenu',
  },
  header: {
    mainNav: 'Principal',
    sections: {
      glide: "Glide",
      new: "Barre supérieure",
      tiling: "Mosaïque",
      keys: "Raccourcis",
      download: "Télécharger",
      platforms: "Mac et Windows",
    },
    jump: "Appuyez sur 1 à 6 pour venir ici",
    darkTheme: "Thème sombre",
    source: 'Code source',
    // Label of the language picker; the language names themselves are never translated.
    language: 'Langue',
  },
  footer: {
    madeBy: 'Une app Quackbyte.',
    license: 'Open source, licence MIT',
    privacy: 'Politique de confidentialité',
  },

  home: {
    title: 'Glide : un gestionnaire de fenêtres à défilement et en mosaïque pour Mac et Windows',
    description:
      'Glide dispose vos fenêtres en colonnes sur une bande horizontale sans fin que vous parcourez au clavier, ou les met toutes en mosaïque sur un seul écran. Gratuit et open source.',
    hero: {
      title: 'Vos fenêtres, en file. Glide.',
      lede: 'Glide place chaque fenêtre dans une colonne sur une bande horizontale sans fin et vous fait passer de l’une à l’autre au clavier ou au trackpad. Ou passez un bureau en mosaïque pour que toutes les fenêtres tiennent à l’écran. Pour Mac et Windows.',
      download: 'Télécharger gratuitement',
      meta: 'Open source, licence MIT. Défile dans l’esprit de niri et PaperWM, se met en mosaïque en spirale comme une disposition dwindle.',
      badge: "Nouveau sur Windows : une barre sur chaque écran",
    },
    how: {
      title: 'Comment ça marche',
      steps: [
        {
          title: 'Chaque fenêtre est une colonne',
          body: 'Les nouvelles fenêtres s’ouvrent à droite de celle que vous utilisez. Les colonnes occupent toute la hauteur de l’écran, avec des largeurs prédéfinies : ⅓, ½, ⅔ ou pleine largeur.',
        },
        {
          title: 'Glissez le long de la bande',
          body: 'Les touches fléchées vous font passer d’une colonne à l’autre, et la bande défile juste assez pour montrer celle qui a le focus.',
        },
        {
          title: 'Organisez sans glisser-déposer',
          body: 'Ajoutez Maj pour emmener la fenêtre avec vous. Empilez des fenêtres dans une colonne, transformez-les en onglets ou envoyez-les vers un autre bureau.',
        },
      ],
    },
    tiling: {
      title: "Ou tout en mosaïque sur un écran",
      lede: "Envie de voir toutes vos fenêtres ? Passez n’importe quel bureau en mosaïque et Glide les fait toutes tenir à l’écran, sans rien à faire défiler. Revenez en arrière et elles gardent leur ordre.",
      points: [
        {
          title: "Une spirale qui s’organise toute seule",
          bodyHtml:
            "Une fenêtre remplit l’écran, deux se le partagent. À partir de la troisième, la dernière tuile se divise à nouveau, en haut et en bas, puis côte à côte. Aucun arbre à gérer.",
        },
        {
          title: "Deux colonnes, ou trois",
          bodyHtml:
            "<kbd>{macTiledColumns}</kbd> ou <kbd>{winTiledColumns}</kbd> bascule entre 2 et 3 colonnes. Sur un écran ultra-large, Glide en choisit 3 pour vous.",
        },
        {
          title: "Déplacez-vous par direction",
          bodyHtml:
            "Les flèches activent la tuile de ce côté, et avec Maj vous l’échangez. Réglez une division sur ⅓, ½ ou ⅔, agrandissez une tuile en plein écran et regroupez des fenêtres en onglets.",
        },
        {
          title: "Une disposition par bureau",
          bodyHtml:
            "Chaque bureau de chaque écran garde sa disposition, même après un redémarrage : éditeur et terminaux en mosaïque sur l’un, une bande de navigateurs sur le suivant.",
        },
      ],
    },
    fresh: {
      eyebrow: "Nouveau sur Windows",
      title: "Une barre sur chaque écran",
      lede: "Glide pour Windows a désormais sa propre barre supérieure : où vous êtes à gauche, l’app au premier plan au milieu, et ce que vous voulez garder à l’œil à droite. Survolez n’importe quel élément pour en savoir plus.",
      setupHtml: "Activez-la dans Paramètres › Barre supérieure, ou avec <kbd>{winBar}</kbd>. Choisissez les éléments et leur ordre, la position, la taille et les couleurs de la barre, et les écrans qui en ont une. Les fenêtres se placent à côté, et elle s’efface devant les apps en plein écran.",
      mac: "Bientôt dans Glide pour Mac",
      callouts: [
        {
          title: "Où vous êtes",
          body: "Vos bureaux, une carte des colonnes avec celles à l’écran allumées, les icônes des fenêtres et la disposition. Cliquez sur l’un d’eux pour y aller.",
        },
        {
          title: "L’app au premier plan",
          body: "Sous le nom que lui donne Windows : « Terminal », pas « Windows Terminal Host ».",
        },
        {
          title: "Ce que vous choisissez",
          body: "La musique en cours, l’utilisation de Claude, le processeur, la mémoire, le GPU, le disque, le réseau, le Bluetooth, le volume, la batterie, le micro et la caméra, votre prochain évènement et l’horloge.",
        },
      ],
      items: [
        {
          title: "Vos limites Claude",
          bodyHtml: "Avec Claude Code connecté sur votre PC, deux petites barres montrent la part utilisée de vos limites sur 5 heures et hebdomadaire. Survolez-les pour savoir quand chacune se réinitialise, et les tokens du jour.",
        },
        {
          title: "Votre prochaine réunion",
          bodyHtml: "L’évènement en cours ou à venir, depuis les comptes de Windows ou n’importe quel lien d’agenda que vous collez, avec le temps restant avant qu’il commence. Cliquez pour rejoindre. La carte de l’horloge affiche le mois.",
        },
        {
          title: "Micro, caméra, Bluetooth",
          bodyHtml: "Une icône ambre tant qu’une app utilise le micro ou la caméra, avec le nom de l’app. Les appareils Bluetooth affichent leur batterie et passent en ambre quand l’un d’eux est presque vide.",
        },
        {
          title: "Quelle app travaille",
          bodyHtml: "Survolez le processeur ou la mémoire pour voir les apps les plus gourmandes, avec des barres. Cliquez sur un chiffre pour ouvrir le Gestionnaire des tâches, les Paramètres ou l’agenda.",
        },
        {
          title: "Réinitialiser sans quitter",
          bodyHtml: "<kbd>{winReset}</kbd>, ou Réinitialiser Glide dans le menu de la zone de notification, remet chaque fenêtre en place et relance les raccourcis, pour quand quelque chose ne va pas.",
        },
        {
          title: "Rechercher dans les paramètres",
          bodyHtml: "Le champ de recherche des Paramètres trouve n’importe quel réglage sur n’importe quelle page, dans chacune des huit langues de Glide.",
        },
      ],
    },
    keyboard: {
      title: 'Conçu pour le clavier',
      points: [
        {
          title: 'Une seule combinaison pour tout',
          bodyHtml: 'Tout commence par <kbd>{macMod}</kbd> sur Mac et <kbd>{winKey}</kbd> sur Windows. Chaque raccourci peut être modifié.',
        },
        {
          title: 'Neuf bureaux et une vue d’ensemble',
          bodyHtml:
            'Chaque bureau a sa propre bande. <kbd>{macOverview}</kbd> ou <kbd>{winOverview}</kbd> les affiche tous ; saisissez du texte pour trouver une fenêtre.',
        },
        {
          title: 'Ne perdez jamais une fenêtre',
          bodyHtml: 'Désactivez Glide ou quittez-le, et chaque fenêtre revient à l’écran. Si Glide plante, un chien de garde fait de même.',
        },
      ],
      sheet: {
        caption: "Les raccourcis par défaut. Modifiez-les dans les Paramètres.",
        action: "Action",
        notYet: "Pas encore",
        actions: {
          focus: "Activer la colonne d’à côté",
          move: "Déplacer la colonne",
          workspace: "Aller au bureau 1 à 9",
          send: "Envoyer la fenêtre vers un bureau",
          width: "Changer la largeur : ⅓, ½, ⅔",
          tiled: "Passer du défilement à la mosaïque",
          zoom: "Pleine largeur, ou plein écran en mosaïque",
          overview: "Vue d’ensemble de tous les bureaux",
          bar: "Afficher ou masquer la barre supérieure",
          cheat: "Tous les raccourcis sur une page",
        },
      },
    },
    downloadTitle: 'Télécharger',
    platformsTitle: 'Mac et Windows',
    open: {
      title: 'Open source',
      points: [
        {
          title: 'Lisez-le, modifiez-le',
          bodyHtml:
            'Glide est gratuit et sous licence MIT. Le code est sur GitHub : <a href="{mac}">Mac</a> (Swift) et <a href="{windows}">Windows</a> (C#).',
        },
        {
          title: 'Dites-nous ce qui ne va pas',
          bodyHtml:
            'Ouvrez un ticket dans le dépôt de votre plateforme : <a href="{macIssues}">Mac</a> ou <a href="{windowsIssues}">Windows</a>.',
        },
        {
          title: "Ni compte, ni pistage",
          bodyHtml:
            "Glide demande à GitHub s’il existe une nouvelle version, et les éléments de la barre supérieure que vous activez ne parlent qu’à leur propre service, comme Anthropic pour l’utilisation de Claude. Rien ne nous parvient. <a href=\"{privacy}\">Politique de confidentialité</a>",
        },
      ],
    },
  },

  strip: {
    label: "Un bureau avec Glide : des colonnes de fenêtres sur une bande horizontale. Utilisez les flèches gauche et droite pour déplacer le focus, avec Maj pour déplacer la fenêtre.",
    swipe: 'ou balayez avec trois doigts',
    tryHtml: "Essayez ici : <kbd>←</kbd> <kbd>→</kbd> pour glisser, et ajoutez <kbd>Maj</kbd> pour emmener la fenêtre.",
    prev: "Activer la fenêtre de gauche",
    next: "Activer la fenêtre de droite",
    apps: {
      terminal: "Terminal",
      editor: "Éditeur",
      notes: "Notes",
      music: "Musique",
      browser: "Navigateur",
      chat: "Messages",
      mail: "Mail",
    },
  },

  tiled: {
    label: "Des fenêtres qui se placent en spirale : chaque nouvelle fenêtre coupe la dernière tuile en deux",
    toggle: "défilement ⇄ mosaïque",
    columns: "2 ou 3 colonnes",
  },

  bar: {
    label: "La barre supérieure de Glide : bureaux, carte des colonnes, app au premier plan, musique en cours, utilisation de Claude, processeur, mémoire, réseau, micro utilisé, Bluetooth, prochain évènement et horloge",
    playing: "Piano pour jour de pluie",
    event: "Revue de design",
    eventIn: "dans 12 min",
    laterToday: "Plus tard aujourd'hui",
    openCalendar: "Cliquez pour ouvrir le calendrier.",
    claudePlan: "Forfait Claude Max",
    fiveHour: "Limite sur 5 heures",
    weekly: "Limite hebdomadaire",
    used5h: "42 % utilisé",
    usedWeek: "18 % utilisé",
    resets5h: "Réinitialisé dans 2 h 10 min · 12:00",
    resetsWeek: "Réinitialisé dans 3 j 23 h · lun. 9:00",
    todayInClaude: "Aujourd’hui dans Claude Code",
    tokensInOut: "1,2M jetons en entrée, 310k en sortie",
    sessions: "6 sessions",
    busiest: "Ceux qui en utilisent le plus :",
    openTaskManager: "Cliquez pour ouvrir le Gestionnaire des tâches.",
    micInUse: "Micro utilisé par Navigateur",
    headphones: "Casque",
    openBluetooth: "Cliquez pour ouvrir les paramètres Bluetooth.",
    today: "Aujourd'hui",
    tomorrow: "Demain",
    todayEvents: ["Revue de design", "Déjeuner d’équipe"],
    tomorrowEvents: ["Planification de la version"],
  },

  downloads: {
    macNote: 'macOS 27 ou version ultérieure, puce Apple. Signé et notarisé par Apple.',
    macButton: 'Télécharger pour Mac',
    windowsNote: 'Windows 11, x64 ou Arm. S’installe sans droits d’administrateur.',
    windowsWarning: 'Pas encore signé avec un certificat de signature de code, donc Windows SmartScreen peut afficher un avertissement la première fois : choisissez Informations complémentaires › Exécuter quand même.',
    windowsX64: 'Télécharger (x64)',
    windowsArm: 'Télécharger (Arm)',
    source: 'Code source',
    releasesHtml:
      'Les deux se mettent à jour tout seuls. Chaque version, avec ses notes et ses sommes de contrôle, est sur GitHub : <a href="{macReleases}">Mac</a>, <a href="{windowsReleases}">Windows</a>.',
  },

  parity: {
    caption:
      'Glide pour Mac et Glide pour Windows partagent le même moteur et les mêmes raccourcis ({macMod} sur Mac, {winKey} sur Windows). Voici ce que fait chacun aujourd’hui.',
    feature: 'Fonctionnalité',
    onlyDiff: "Seulement les différences",
    status: {
      yes: 'Oui',
      partial: 'En partie',
      planned: 'Prévu',
      na: 'Inutile',
    },
  },

  features: {
    groups: {
      tiling: 'Mosaïque',
      workspaces: 'Bureaux et écrans',
      input: 'Saisie',
      appearance: 'Apparence',
      behavior: 'Comportement',
      topBar: "Barre supérieure",
    },
    names: {
      columns: 'Des colonnes sur une bande horizontale sans fin',
      stacks: 'Piles : plusieurs fenêtres dans une colonne',
      tabs: 'Colonnes en onglets',
      widths: 'Largeurs prédéfinies, pleine largeur et centrage',
      tiledLayout: "Mosaïque en spirale ou bande à défilement, par bureau",
      tiledColumns: "Mosaïque sur 2 ou 3 colonnes, 3 sur les écrans ultra-larges",
      tiledMoves: "Mosaïque : activer et échanger par direction, régler les divisions, agrandir une tuile",
      resize: 'Redimensionner une colonne en faisant glisser son bord',
      floating: 'Fenêtres flottantes',
      slideAnimation: 'Animation de glissement',
      dragWindow: 'Glisser une fenêtre vers une pile, des onglets ou un autre écran',
      nineWorkspaces: 'Neuf bureaux',
      everyMonitor: 'Chaque écran en mosaïque, avec ses propres bureaux',
      workspacesInUse: 'Bureaux utilisés, dans la barre des menus ou la zone de notification',
      workspaceNumbers: 'Numéro du bureau affiché à l’écran lors du changement',
      overview: 'Vue d’ensemble de tous les bureaux, filtrable en saisissant du texte',
      livePreviews: 'Aperçus en direct des fenêtres dans la vue d’ensemble',
      shortcuts: 'Un raccourci pour chaque action, tous modifiables',
      cheatSheet: "Tous les raccourcis sur une page",
      clashWarnings: 'Alertes en cas de conflit de raccourcis',
      swipe: 'Balayage à trois doigts le long de la bande',
      mouseWheel: 'Molette de la souris le long de la bande',
      systemShortcuts: 'Remplacement des raccourcis de fenêtres du système',
      gap: 'Espace entre les fenêtres',
      focusRingColor: 'Contour de focus de n’importe quelle couleur',
      focusRingThickness: 'Épaisseur du contour de focus',
      dimUnfocused: 'Atténuation des fenêtres inactives',
      appRules: 'Règles par app : flottante, mosaïque, largeur, bureau',
      reopenApps: 'Les apps se rouvrent là où vous les rangez',
      restoreWindows: 'Fenêtres remises en place à l’arrêt de la mosaïque ou à la fermeture de Glide',
      watchdog: 'Chien de garde en cas de plantage, qui remet les fenêtres en place',
      startAtLogin: 'Lancement à l’ouverture de session',
      autoUpdates: 'Mises à jour automatiques',
      runAsAdmin: 'Gestion des apps exécutées en tant qu’administrateur',
      resetGlide: "Réinitialiser Glide sans quitter",
      settingsSearch: "Rechercher dans les paramètres",
      reportProblem: "Signaler un problème, avec le journal prêt à joindre",
      languages: "En huit langues, nouveautés comprises",
      topBar: "Une barre sur chaque écran : bureaux, carte des colonnes, app au premier plan",
      barStats: "Processeur, mémoire, GPU, disque, réseau, volume et batterie, avec les apps les plus gourmandes",
      barMedia: "La musique en cours, un clic pour mettre en pause",
      barClaude: "Limites du forfait Claude et utilisation du jour",
      barDevices: "Micro et caméra utilisés, appareils Bluetooth et leur batterie",
      barCalendar: "Prochain évènement, et le mois sous l’horloge",
    },
    notes: {
      tiledLayout:
        'Sous Windows, Win+Ctrl+T bascule le bureau ; sur Mac, ⌃⌥T. En mosaïque, toutes les fenêtres tiennent à l’écran en spirale, sans défilement. Chaque bureau garde sa disposition, et Paramètres › Général › Disposition choisit celle des nouveaux.',
      workspacesInUse:
        'Sous Windows, l’icône de la zone de notification affiche une grille 3×3 des neuf bureaux, ceux qui sont utilisés étant allumés. Glide pour Mac affiche leurs numéros dans la barre des menus.',
      livePreviews: 'Sur Mac, avec l’autorisation d’enregistrement de l’écran ; sans elle, des icônes d’apps.',
      systemShortcuts: 'Sur Mac, les raccourcis ⌃⌥ de Glide n’entrent pas en conflit avec macOS.',
      runAsAdmin: 'Windows uniquement : redémarrez Glide en tant qu’administrateur.',
      topBar: "Sur Mac, la barre des menus affiche les bureaux utilisés en attendant la barre.",
    },
  },

  privacy: {
    title: 'Politique de confidentialité | Glide',
    description: 'Comment Glide et ce site web traitent vos données : Glide n’en collecte aucune.',
    heading: 'Politique de confidentialité',
    updated: 'Dernière mise à jour le {date}',
    intro:
      'Glide ne collecte, ne stocke et ne partage aucune donnée personnelle. Votre disposition, vos raccourcis et vos réglages restent sur votre ordinateur.',
    responsible: {
      title: 'Responsable',
      bodyHtml:
        'Glide est un logiciel open source créé par <a href="{maintainerUrl}">{maintainer}</a> sous le nom {brand}. Pour toute question de confidentialité, ouvrez un ticket sur <a href="{macIssues}">GitHub</a>.',
    },
    apps: {
      title: 'Les apps Glide',
      stores: {
        title: 'Ce qu’elles stockent',
        bodyHtml:
          'Vos réglages, raccourcis, règles d’apps et la disposition de vos fenêtres sont enregistrés uniquement sur votre ordinateur : dans les préférences de macOS pour Glide sur Mac, et dans <span class="path">{appData}</span> sous Windows. Glide pour Windows tient aussi un journal dans <span class="path">{localAppData}</span>, qui reste sur votre PC.',
      },
      updates: {
        title: 'Recherche de mises à jour',
        bodyHtml:
          'Pour rester à jour, Glide demande à GitHub environ une fois par jour s’il existe une version plus récente, et la télécharge depuis GitHub lorsque vous l’installez. Cette requête contient la version de Glide et, comme toute requête, votre adresse IP ; rien d’autre n’est envoyé, et nous ne la recevons pas. GitHub la traite conformément à sa <a href="{githubPrivacy}">déclaration de confidentialité générale</a>. Désactivez la recherche dans les réglages de Glide, sous Mises à jour.',
      },
      doesNot: {
        title: 'Ce que les apps ne font pas',
        items: [
          'Elles ne collectent aucune donnée personnelle, donnée d’utilisation ni identifiant.',
          'Elles n’incluent aucun outil de statistiques, de publicité ni de suivi, quel qu’il soit.',
          'Elles ne lisent ni le contenu de vos fenêtres ni ce que vous saisissez. Glide surveille uniquement ses propres raccourcis.',
        ],
      },
      permissions: {
        title: 'Autorisations sur Mac',
        body: 'Glide a besoin d’un accès à l’accessibilité pour lire la position des fenêtres, les déplacer, les redimensionner et leur donner le focus. L’enregistrement de l’écran est facultatif et ne sert qu’à afficher des aperçus de fenêtres dans la vue d’ensemble ; les images ne quittent jamais votre Mac.',
      },
    },
    topBar: {
      title: "La barre supérieure sur Windows",
      bodyHtml:
        "Les éléments de la barre n’affichent que ce que vous activez. L’utilisation de Claude lit la connexion de Claude Code sur votre PC et ne l’envoie qu’à Anthropic, pour demander l’utilisation de votre forfait, selon la politique de confidentialité d’Anthropic ; Glide ne la renouvelle jamais, et les journaux de Claude Code, d’où viennent les tokens du jour, restent sur votre PC. Les liens d’agenda que vous collez sont téléchargés depuis leur propre adresse. Tout le reste (les agendas des comptes de Windows, la musique en cours, le Bluetooth, le micro et la caméra, le processeur et le reste) est lu depuis Windows et reste sur votre PC.",
    },
    website: {
      title: 'Ce site web',
      bodyHtml:
        'Ce site web n’utilise ni cookies, ni outils de statistiques, ni traceurs, et ses polices sont servies depuis le même endroit que le site. Il est hébergé sur GitHub Pages, et les boutons de téléchargement demandent à GitHub la dernière version depuis votre navigateur. GitHub peut traiter votre adresse IP dans les journaux de ses serveurs pour des raisons de sécurité et pour diffuser le site, comme l’explique sa <a href="{githubPrivacy}">déclaration de confidentialité générale</a>.',
    },
    rights: {
      title: 'Vos droits',
      bodyHtml:
        'En vertu du RGPD, vous pouvez demander l’accès aux données personnelles que nous détenons à votre sujet, leur rectification ou leur suppression ; comme Glide ne nous en envoie aucune, nous n’en détenons normalement pas. Vous pouvez aussi déposer une réclamation auprès de l’autorité espagnole de protection des données, l’<a href="{aepd}">Agencia Española de Protección de Datos</a>.',
    },
  },
};
