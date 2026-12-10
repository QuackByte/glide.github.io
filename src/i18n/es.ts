// Spanish (Spain) copy. See en.ts for how the strings, `Html` keys and {tokens} work.

import type { Messages } from './en';

export const es: Messages = {
  site: {
    skip: 'Saltar al contenido',
  },
  header: {
    mainNav: 'Principal',
    sections: {
      glide: "Glide",
      new: "Barra superior",
      tiling: "Mosaico",
      keys: "Atajos",
      download: "Descargar",
      platforms: "Mac y Windows",
    },
    jump: "Pulsa del 1 al 6 para saltar aquí",
    darkTheme: "Tema oscuro",
    source: 'Código',
    language: 'Idioma',
  },
  footer: {
    madeBy: 'Una app de Quackbyte.',
    license: 'Código abierto, licencia MIT',
    privacy: 'Política de privacidad',
  },

  home: {
    title: 'Glide: gestor de ventanas con desplazamiento y mosaico para Mac y Windows',
    description:
      'Glide coloca tus ventanas en columnas sobre una tira horizontal sin fin y te deslizas por ellas con el teclado, o las reparte todas en una pantalla. Gratis y de código abierto.',
    hero: {
      title: 'Tus ventanas, en fila. Deslízate.',
      lede: 'Glide coloca cada ventana en una columna de una tira horizontal sin fin y te mueve por ellas con el teclado o el trackpad. O pon un escritorio en mosaico para que todas las ventanas quepan en la pantalla. Para Mac y Windows.',
      download: 'Descargar gratis',
      meta: 'Código abierto, licencia MIT. Se desplaza como niri y PaperWM, y hace mosaico en espiral como un layout dwindle.',
      badge: "Novedad en Windows: una barra en cada monitor",
    },
    how: {
      title: 'Cómo funciona',
      steps: [
        {
          title: 'Cada ventana, una columna',
          body: 'Las ventanas nuevas se abren a la derecha de la que usas. Las columnas ocupan toda la altura y tienen anchos fijos: ⅓, ½, ⅔ o completo.',
        },
        {
          title: 'Deslízate por la tira',
          body: 'Las flechas te llevan de columna en columna y la tira se desplaza lo justo para mostrar la que tiene el foco.',
        },
        {
          title: 'Ordena sin arrastrar',
          body: 'Añade Mayúsculas para llevarte la ventana. Apila ventanas en una columna, conviértelas en pestañas o envíalas a otro escritorio.',
        },
      ],
    },
    tiling: {
      title: "O todo en mosaico en una pantalla",
      lede: "¿Quieres ver todas las ventanas? Pon cualquier escritorio en mosaico y Glide las encaja todas en la pantalla, sin nada que desplazar. Vuelve atrás y conservan su orden.",
      points: [
        {
          title: "Una espiral que se ordena sola",
          bodyHtml:
            "Una ventana llena la pantalla y dos la comparten. A partir de la tercera, el último mosaico se vuelve a dividir, arriba y abajo y luego lado a lado. Sin árboles que gestionar.",
        },
        {
          title: "Dos columnas, o tres",
          bodyHtml:
            "<kbd>{macTiledColumns}</kbd> o <kbd>{winTiledColumns}</kbd> cambia entre 2 y 3 columnas. En una pantalla ultrapanorámica, Glide elige 3 por ti.",
        },
        {
          title: "Muévete por dirección",
          bodyHtml:
            "Las flechas enfocan el mosaico de ese lado, y con Mayús lo intercambias. Ajusta una división a ⅓, ½ o ⅔, amplía un mosaico a toda la pantalla y agrupa ventanas en pestañas.",
        },
        {
          title: "Una disposición por escritorio",
          bodyHtml:
            "Cada escritorio de cada pantalla conserva su disposición, incluso tras reiniciar: el editor y las terminales en mosaico en uno, una tira de navegadores en el siguiente.",
        },
      ],
    },
    fresh: {
      eyebrow: "Novedad en Windows",
      title: "Una barra en cada monitor",
      lede: "Glide para Windows ya tiene su propia barra superior: dónde estás a la izquierda, la app en primer plano en el centro y lo que quieras vigilar a la derecha. Pasa el puntero por encima de cualquier cosa para ver más.",
      setupHtml: "Actívala en Configuración › Barra superior, o con <kbd>{winBar}</kbd>. Elige los elementos y su orden, la posición, el tamaño y los colores de la barra, y qué monitores la tienen. Las ventanas se colocan a su lado, y se aparta para las apps a pantalla completa.",
      mac: "Llegará a Glide para Mac",
      callouts: [
        {
          title: "Dónde estás",
          body: "Tus escritorios, un mapa de las columnas con las que están en pantalla iluminadas, los iconos de las ventanas y la disposición. Haz clic en cualquiera para ir allí.",
        },
        {
          title: "La app en primer plano",
          body: "Con el nombre que le da Windows: «Terminal», no «Windows Terminal Host».",
        },
        {
          title: "Lo que elijas",
          body: "Lo que suena, el uso de Claude, CPU, memoria, GPU, disco, red, Bluetooth, volumen, batería, micrófono y cámara, tu próximo evento y el reloj.",
        },
      ],
      items: [
        {
          title: "Tus límites de Claude",
          bodyHtml: "Con Claude Code conectado en tu PC, dos barritas muestran cuánto has usado de tus límites de 5 horas y semanal. Pasa el puntero para ver cuándo se reinicia cada uno y los tokens de hoy.",
        },
        {
          title: "Tu próxima reunión",
          bodyHtml: "El evento en curso o el siguiente, de las cuentas de Windows o de cualquier enlace de calendario que pegues, con cuánto falta para que empiece. Haz clic para unirte. La tarjeta del reloj muestra el mes.",
        },
        {
          title: "Micrófono, cámara, Bluetooth",
          bodyHtml: "Un icono ámbar mientras una app usa el micrófono o la cámara, y te dice cuál. Los dispositivos Bluetooth muestran su batería y se ponen ámbar cuando a uno le queda poca.",
        },
        {
          title: "Qué app está ocupada",
          bodyHtml: "Pasa el puntero por CPU o memoria para ver las apps que más consumen, con barras. Haz clic en una cifra para abrir el Administrador de tareas, Configuración o el calendario.",
        },
        {
          title: "Restablecer sin salir",
          bodyHtml: "<kbd>{winReset}</kbd>, o Restablecer Glide en el menú de la bandeja, devuelve cada ventana a su sitio y reinicia los atajos, para cuando algo va mal.",
        },
        {
          title: "Buscar en la configuración",
          bodyHtml: "El cuadro de búsqueda de Configuración encuentra cualquier ajuste en cualquier página, en cualquiera de los ocho idiomas de Glide.",
        },
      ],
    },
    keyboard: {
      title: 'Hecho para el teclado',
      points: [
        {
          title: 'Un acorde para todo',
          bodyHtml: 'Todo empieza con <kbd>{macMod}</kbd> en Mac y <kbd>{winKey}</kbd> en Windows. Cada atajo se puede cambiar.',
        },
        {
          title: 'Nueve escritorios y una vista general',
          bodyHtml:
            'Cada escritorio es su propia tira. <kbd>{macOverview}</kbd> o <kbd>{winOverview}</kbd> los muestran todos; escribe para buscar una ventana.',
        },
        {
          title: 'Nunca pierdes una ventana',
          bodyHtml: 'Al desactivar Glide o salir, cada ventana vuelve a la pantalla. Si Glide falla, un vigilante hace lo mismo.',
        },
      ],
      sheet: {
        caption: "Los atajos predeterminados. Cambia cualquiera en Configuración.",
        action: "Acción",
        notYet: "Aún no",
        actions: {
          focus: "Enfocar la columna de cada lado",
          move: "Mover la columna",
          workspace: "Ir al escritorio 1 a 9",
          send: "Enviar la ventana a un escritorio",
          width: "Cambiar el ancho: ⅓, ½, ⅔",
          tiled: "Cambiar entre desplazamiento y mosaico",
          zoom: "Ancho completo, o pantalla completa en mosaico",
          overview: "Vista general de todos los escritorios",
          bar: "Mostrar u ocultar la barra superior",
          cheat: "Todos los atajos en una página",
        },
      },
    },
    downloadTitle: 'Descargar',
    platformsTitle: 'Mac y Windows',
    open: {
      title: 'Código abierto',
      points: [
        {
          title: 'Léelo, cámbialo',
          bodyHtml:
            'Glide es gratis y de licencia MIT. El código está en GitHub: <a href="{mac}">Mac</a> (Swift) y <a href="{windows}">Windows</a> (C#).',
        },
        {
          title: 'Cuéntanos qué falla',
          bodyHtml:
            'Abre un issue en el repositorio de tu plataforma: <a href="{macIssues}">Mac</a> o <a href="{windowsIssues}">Windows</a>.',
        },
        {
          title: "Sin cuentas ni rastreo",
          bodyHtml:
            "Glide pregunta a GitHub si hay una versión nueva, y los elementos de la barra superior que actives solo hablan con su propio servicio, como Anthropic para el uso de Claude. A nosotros no nos llega nada. <a href=\"{privacy}\">Política de privacidad</a>",
        },
      ],
    },
  },

  strip: {
    label: "Un escritorio con Glide: columnas de ventanas en una tira horizontal. Usa las flechas izquierda y derecha para mover el foco, con Mayús para mover la ventana.",
    swipe: 'o desliza tres dedos',
    tryHtml: "Pruébalo aquí: <kbd>←</kbd> <kbd>→</kbd> para deslizarte, y añade <kbd>Mayús</kbd> para llevarte la ventana.",
    prev: "Enfocar la ventana de la izquierda",
    next: "Enfocar la ventana de la derecha",
    apps: {
      terminal: "Terminal",
      editor: "Editor",
      notes: "Notas",
      music: "Música",
      browser: "Navegador",
      chat: "Chat",
      mail: "Correo",
    },
  },

  tiled: {
    label: "Ventanas que se colocan solas en espiral: cada ventana nueva divide en dos el último mosaico",
    toggle: "desplazamiento ⇄ mosaico",
    columns: "2 o 3 columnas",
  },

  bar: {
    label: "La barra superior de Glide: escritorios, un mapa de las columnas, la app en primer plano, lo que suena, el uso de Claude, CPU, memoria, red, el micrófono en uso, Bluetooth, el próximo evento y el reloj",
    playing: "Piano para días de lluvia",
    event: "Revisión de diseño",
    eventIn: "en 12 min",
    laterToday: "Más tarde hoy",
    openCalendar: "Haz clic para abrir el calendario.",
    claudePlan: "Plan Claude Max",
    fiveHour: "Límite de 5 horas",
    weekly: "Límite semanal",
    used5h: "42 % usado",
    usedWeek: "18 % usado",
    resets5h: "Se renueva en 2 h 10 min · 12:00",
    resetsWeek: "Se renueva en 3 d 23 h · lu. 9:00",
    todayInClaude: "Hoy en Claude Code",
    tokensInOut: "1,2M tokens de entrada, 310k de salida",
    sessions: "6 sesiones",
    busiest: "Los que más usan:",
    openTaskManager: "Haz clic para abrir el Administrador de tareas.",
    micInUse: "Micrófono en uso por Navegador",
    headphones: "Auriculares",
    openBluetooth: "Haz clic para abrir la configuración de Bluetooth.",
    today: "Hoy",
    tomorrow: "Mañana",
    todayEvents: ["Revisión de diseño", "Comida del equipo"],
    tomorrowEvents: ["Planificación de la versión"],
  },

  downloads: {
    macNote: 'macOS 27 o posterior, Apple silicon. Firmada y notarizada por Apple.',
    macButton: 'Descargar para Mac',
    windowsNote: 'Windows 11, x64 o Arm. Se instala sin permisos de administrador.',
    windowsWarning:
      'Aún no está firmado con un certificado de código, así que Windows SmartScreen puede avisar la primera vez: elige Más información › Ejecutar de todas formas.',
    windowsX64: 'Descargar (x64)',
    windowsArm: 'Descargar (Arm)',
    source: 'Código fuente',
    releasesHtml:
      'Las dos se actualizan solas. Cada versión, con sus notas y sumas de verificación, está en GitHub: <a href="{macReleases}">Mac</a>, <a href="{windowsReleases}">Windows</a>.',
  },

  parity: {
    caption:
      'Glide para Mac y Glide para Windows comparten el mismo motor y los mismos atajos ({macMod} en Mac, {winKey} en Windows). Esto es lo que hace cada una hoy.',
    feature: 'Función',
    onlyDiff: "Solo lo que cambia",
    status: {
      yes: 'Sí',
      partial: 'En parte',
      planned: 'Previsto',
      na: 'No aplica',
    },
  },

  features: {
    groups: {
      tiling: 'Mosaico',
      workspaces: 'Escritorios y monitores',
      input: 'Entrada',
      appearance: 'Apariencia',
      behavior: 'Comportamiento',
      topBar: "Barra superior",
    },
    names: {
      columns: 'Columnas en una tira horizontal sin fin',
      stacks: 'Pilas: varias ventanas en una columna',
      tabs: 'Columnas con pestañas',
      widths: 'Anchos predefinidos, ancho completo y centrado',
      tiledLayout: "Mosaico en espiral o tira desplazable, por escritorio",
      tiledColumns: "Mosaico de 2 o 3 columnas, 3 en pantallas ultrapanorámicas",
      tiledMoves: "Mosaico: enfocar e intercambiar por dirección, ajustar divisiones, ampliar un mosaico",
      resize: 'Cambiar el ancho arrastrando el borde',
      floating: 'Ventanas flotantes',
      slideAnimation: 'Animación de deslizamiento',
      dragWindow: 'Arrastrar una ventana a una pila, a pestañas o a otro monitor',
      nineWorkspaces: 'Nueve escritorios',
      everyMonitor: 'Mosaico en cada monitor, con sus propios escritorios',
      workspacesInUse: 'Escritorios en uso, en la barra de menús o la bandeja',
      workspaceNumbers: 'Números de escritorio en pantalla al cambiar',
      overview: 'Vista general de todos los escritorios, filtrable al escribir',
      livePreviews: 'Vistas previas en directo en la vista general',
      shortcuts: 'Un atajo para cada acción, todos reasignables',
      cheatSheet: "Todos los atajos en una página",
      clashWarnings: 'Avisos de atajos que chocan',
      swipe: 'Deslizar con tres dedos por la tira',
      mouseWheel: 'Rueda del ratón por la tira',
      systemShortcuts: 'Sustituir los atajos de ventanas del sistema',
      gap: 'Separación entre ventanas',
      focusRingColor: 'Borde de foco de cualquier color',
      focusRingThickness: 'Grosor del borde de foco',
      dimUnfocused: 'Atenuar las ventanas sin foco',
      appRules: 'Reglas por app: flotar, mosaico, ancho, escritorio',
      reopenApps: 'Las apps se reabren donde las tienes',
      restoreWindows: 'Ventanas devueltas al parar el mosaico o salir',
      watchdog: 'Vigilante que recoloca las ventanas si Glide falla',
      startAtLogin: 'Abrir al iniciar sesión',
      autoUpdates: 'Actualizaciones automáticas',
      runAsAdmin: 'Gestionar apps que se ejecutan como administrador',
      resetGlide: "Restablecer Glide sin salir",
      settingsSearch: "Buscar en la configuración",
      reportProblem: "Informar de un problema, con el registro listo para adjuntar",
      languages: "En ocho idiomas, novedades incluidas",
      topBar: "Una barra en cada monitor: escritorios, mapa de columnas, la app en primer plano",
      barStats: "CPU, memoria, GPU, disco, red, volumen y batería, con las apps que más consumen",
      barMedia: "Lo que suena, con clic para pausar",
      barClaude: "Límites del plan de Claude y uso de hoy",
      barDevices: "Micrófono y cámara en uso, dispositivos Bluetooth y su batería",
      barCalendar: "Próximo evento, y el mes bajo el reloj",
    },
    notes: {
      tiledLayout:
        'En Windows, Win+Ctrl+T cambia el escritorio; en Mac, ⌃⌥T. En el mosaico todas las ventanas caben en la pantalla en espiral, sin desplazarte. Cada escritorio conserva su disposición, y Configuración › General › Disposición define la de los nuevos.',
      workspacesInUse:
        'En Windows, el icono de la bandeja muestra una cuadrícula de 3×3 con los nueve escritorios, iluminando los que están en uso. Glide para Mac muestra sus números en la barra de menús.',
      livePreviews: 'En Mac, con el permiso de Grabación de pantalla; iconos de app sin él.',
      systemShortcuts: 'En Mac, los atajos ⌃⌥ de Glide no chocan con macOS.',
      runAsAdmin: 'Solo Windows: reinicia Glide como administrador.',
      topBar: "En Mac, la barra de menús muestra los escritorios en uso hasta que llegue la barra.",
    },
  },

  privacy: {
    title: 'Política de privacidad | Glide',
    description: 'Cómo tratan tus datos Glide y esta web: Glide no recopila ninguno.',
    heading: 'Política de privacidad',
    updated: 'Última actualización: {date}',
    intro:
      'Glide no recopila, guarda ni comparte datos personales. Tu disposición, tus atajos y tus ajustes se quedan en tu equipo.',
    responsible: {
      title: 'Responsable',
      bodyHtml:
        'Glide es software de código abierto hecho por <a href="{maintainerUrl}">{maintainer}</a> como {brand}. Para cualquier duda de privacidad, abre un issue en <a href="{macIssues}">GitHub</a>.',
    },
    apps: {
      title: 'Las apps de Glide',
      stores: {
        title: 'Qué guardan',
        bodyHtml:
          'Tus ajustes, atajos, reglas de apps y disposición de ventanas se guardan solo en tu equipo: en las preferencias de macOS para Glide en Mac, y en <span class="path">{appData}</span> en Windows. Glide para Windows también guarda un registro en <span class="path">{localAppData}</span>, que no sale de tu PC.',
      },
      updates: {
        title: 'Comprobación de actualizaciones',
        bodyHtml:
          'Para mantenerse al día, Glide pregunta a GitHub más o menos una vez al día si hay una versión nueva, y la descarga de GitHub cuando la instalas. Esa petición lleva la versión de Glide y, como cualquier petición, tu dirección IP; no se envía nada más y nosotros no la recibimos. GitHub la trata según su <a href="{githubPrivacy}">declaración de privacidad</a>. Puedes desactivarla en los Ajustes de Glide, en Actualizaciones.',
      },
      doesNot: {
        title: 'Qué no hacen',
        items: [
          'No recopilan datos personales, de uso ni identificadores.',
          'No incluyen analíticas, publicidad ni rastreo de ningún tipo.',
          'No leen el contenido de tus ventanas ni lo que escribes. Glide solo atiende a sus propios atajos.',
        ],
      },
      permissions: {
        title: 'Permisos en Mac',
        body: 'Glide necesita el permiso de Accesibilidad para leer la posición de las ventanas y moverlas, cambiar su tamaño y darles el foco. Grabación de pantalla es opcional y solo sirve para las vistas previas de la vista general; las imágenes no salen de tu Mac.',
      },
    },
    topBar: {
      title: "La barra superior en Windows",
      bodyHtml:
        "Los elementos de la barra solo muestran lo que actives. El uso de Claude lee la sesión de Claude Code en tu PC y la envía solo a Anthropic, para consultar el uso de tu plan, según la política de privacidad de Anthropic; Glide nunca la renueva, y los registros de Claude Code, de donde salen los tokens de hoy, se quedan en tu PC. Los enlaces de calendario que pegues se descargan de su propia dirección. Todo lo demás (los calendarios de las cuentas de Windows, lo que suena, Bluetooth, el micrófono y la cámara, la CPU y el resto) se lee de Windows y se queda en tu PC.",
    },
    website: {
      title: 'Esta web',
      bodyHtml:
        'Esta web no usa cookies, analíticas ni rastreadores, y sus fuentes se sirven desde el mismo sitio. Está alojada en GitHub Pages, y los botones de descarga preguntan a GitHub por la última versión desde tu navegador. GitHub puede tratar tu dirección IP en sus registros por seguridad y para servir la web, como explica su <a href="{githubPrivacy}">declaración de privacidad</a>.',
    },
    rights: {
      title: 'Tus derechos',
      bodyHtml:
        'Según el RGPD puedes pedir acceso, rectificación o supresión de los datos personales que tengamos sobre ti; como Glide no nos envía ninguno, normalmente no tenemos ninguno. También puedes reclamar ante la <a href="{aepd}">Agencia Española de Protección de Datos</a>.',
    },
  },
};
