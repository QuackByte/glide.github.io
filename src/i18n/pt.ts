// Brazilian Portuguese copy. See en.ts for how the strings, `Html` keys and {tokens} work.

import type { Messages } from './en';

export const pt: Messages = {
  site: {
    skip: 'Ir para o conteúdo',
  },
  header: {
    mainNav: 'Principal',
    sections: {
      glide: "Glide",
      new: "Barra superior",
      tiling: "Mosaico",
      keys: "Atalhos",
      download: "Baixar",
      platforms: "Mac e Windows",
    },
    jump: "Pressione de 1 a 6 para vir para cá",
    darkTheme: "Tema escuro",
    source: 'Código-fonte',
    // Label of the language picker; the language names themselves are never translated.
    language: 'Idioma',
  },
  footer: {
    madeBy: 'Um app da Quackbyte.',
    license: 'Código aberto, licença MIT',
    privacy: 'Política de privacidade',
  },

  home: {
    title: 'Glide: um gerenciador de janelas com rolagem e mosaico para Mac e Windows',
    description:
      'O Glide organiza suas janelas em colunas numa faixa horizontal sem fim, pela qual você desliza com o teclado, ou as organiza todas em mosaico numa tela. Gratuito e de código aberto.',
    hero: {
      title: 'Suas janelas, em fila. Glide.',
      lede: 'O Glide coloca cada janela em uma coluna numa faixa horizontal sem fim e leva você de uma a outra com o teclado ou o trackpad. Ou coloque um espaço de trabalho em mosaico para que todas as janelas caibam na tela. Para Mac e Windows.',
      download: 'Baixar grátis',
      meta: 'Código aberto, licença MIT. Rola como o niri e o PaperWM, e organiza em mosaico espiral como um layout dwindle.',
      badge: "Novidade no Windows: uma barra em cada monitor",
    },
    how: {
      title: 'Como funciona',
      steps: [
        {
          title: 'Cada janela é uma coluna',
          body: 'As janelas novas abrem à direita da que você está usando. As colunas ocupam a altura da tela em larguras fixas: ⅓, ½, ⅔ ou total.',
        },
        {
          title: 'Deslize pela faixa',
          body: 'As setas levam você de coluna em coluna, e a faixa rola só o necessário para mostrar a que está em foco.',
        },
        {
          title: 'Organize sem arrastar',
          body: 'Adicione Shift para levar a janela junto. Empilhe janelas em uma coluna, transforme-as em abas ou envie-as para outro espaço de trabalho.',
        },
      ],
    },
    tiling: {
      title: "Ou tudo em mosaico numa tela",
      lede: "Quer ver todas as janelas? Coloque qualquer espaço de trabalho em mosaico e o Glide encaixa todas na tela, sem nada para rolar. Volte atrás e elas mantêm a ordem.",
      points: [
        {
          title: "Uma espiral que se organiza sozinha",
          bodyHtml:
            "Uma janela ocupa a tela e duas a dividem. A partir da terceira, o último bloco se divide de novo, em cima e embaixo, depois lado a lado. Nenhuma árvore para gerenciar.",
        },
        {
          title: "Duas colunas, ou três",
          bodyHtml:
            "<kbd>{macTiledColumns}</kbd> ou <kbd>{winTiledColumns}</kbd> alterna entre 2 e 3 colunas. Numa tela ultrawide, o Glide escolhe 3 para você.",
        },
        {
          title: "Mova-se por direção",
          bodyHtml:
            "As setas focam o bloco daquele lado, e com Shift você troca de lugar com ele. Ajuste uma divisão para ⅓, ½ ou ⅔, amplie um bloco para a tela inteira e agrupe janelas em abas.",
        },
        {
          title: "Um layout por espaço de trabalho",
          bodyHtml:
            "Cada espaço de trabalho de cada tela mantém o próprio layout, mesmo depois de reiniciar: editor e terminais em mosaico num, uma faixa de navegadores no seguinte.",
        },
      ],
    },
    fresh: {
      eyebrow: "Novidade no Windows",
      title: "Uma barra em cada monitor",
      lede: "O Glide para Windows agora tem sua própria barra superior: onde você está à esquerda, o app em primeiro plano no meio e o que você quiser acompanhar à direita. Passe o ponteiro sobre qualquer item para ver mais.",
      setupHtml: "Ative em Configurações › Barra superior, ou com <kbd>{winBar}</kbd>. Escolha os itens e a ordem deles, a posição, o tamanho e as cores da barra, e quais monitores têm uma. As janelas ficam lado a lado com ela, e ela sai da frente dos apps em tela cheia.",
      mac: "Chegando ao Glide para Mac",
      callouts: [
        {
          title: "Onde você está",
          body: "Seus espaços de trabalho, um mapa das colunas com as que estão na tela acesas, os ícones das janelas e o layout. Clique em qualquer um para ir até lá.",
        },
        {
          title: "O app em primeiro plano",
          body: "Com o nome que o Windows mostra: “Terminal”, não “Windows Terminal Host”.",
        },
        {
          title: "O que você escolher",
          body: "O que está tocando, uso do Claude, CPU, memória, GPU, disco, rede, Bluetooth, volume, bateria, microfone e câmera, seu próximo evento e o relógio.",
        },
      ],
      items: [
        {
          title: "Seus limites do Claude",
          bodyHtml: "Com o Claude Code conectado no seu PC, duas barrinhas mostram quanto você já usou dos limites de 5 horas e semanal. Passe o ponteiro para ver quando cada um é redefinido e os tokens de hoje.",
        },
        {
          title: "Sua próxima reunião",
          bodyHtml: "O evento em andamento ou o próximo, das contas do Windows ou de qualquer link de calendário que você colar, com quanto falta para começar. Clique para entrar. O cartão do relógio mostra o mês.",
        },
        {
          title: "Microfone, câmera, Bluetooth",
          bodyHtml: "Um ícone âmbar enquanto algum app usa o microfone ou a câmera, dizendo qual é. Dispositivos Bluetooth mostram a bateria e ficam âmbar quando um está acabando.",
        },
        {
          title: "Qual app está ocupado",
          bodyHtml: "Passe o ponteiro sobre CPU ou memória para ver os apps que mais consomem, com barras. Clique em um número para abrir o Gerenciador de Tarefas, as Configurações ou o calendário.",
        },
        {
          title: "Redefinir sem sair",
          bodyHtml: "<kbd>{winReset}</kbd>, ou Redefinir o Glide no menu da bandeja, coloca cada janela de volta no lugar e reinicia os atalhos, para quando algo dá errado.",
        },
        {
          title: "Pesquisar configurações",
          bodyHtml: "A caixa de pesquisa das Configurações encontra qualquer ajuste em qualquer página, em qualquer um dos oito idiomas do Glide.",
        },
      ],
    },
    keyboard: {
      title: 'Feito para o teclado',
      points: [
        {
          title: 'Um único atalho-base para tudo',
          bodyHtml: 'Tudo começa com <kbd>{macMod}</kbd> no Mac e <kbd>{winKey}</kbd> no Windows. Todos os atalhos podem ser alterados.',
        },
        {
          title: 'Nove espaços de trabalho e uma visão geral',
          bodyHtml:
            'Cada espaço de trabalho é uma faixa própria. <kbd>{macOverview}</kbd> ou <kbd>{winOverview}</kbd> mostra todos; digite para encontrar uma janela.',
        },
        {
          title: 'Nunca perca uma janela',
          bodyHtml: 'Desative o Glide ou saia dele e todas as janelas voltam para a tela. Se o Glide travar, um vigia faz o mesmo.',
        },
      ],
      sheet: {
        caption: "Os atalhos padrão. Mude qualquer um nas Configurações.",
        action: "Ação",
        notYet: "Ainda não",
        actions: {
          focus: "Focar a coluna de cada lado",
          move: "Mover a coluna",
          workspace: "Ir para o espaço de trabalho 1 a 9",
          send: "Enviar a janela para um espaço de trabalho",
          width: "Alternar a largura: ⅓, ½, ⅔",
          tiled: "Alternar entre rolagem e mosaico",
          zoom: "Largura total, ou tela cheia no mosaico",
          overview: "Visão geral de todos os espaços de trabalho",
          bar: "Mostrar ou ocultar a barra superior",
          cheat: "Todos os atalhos em uma página",
        },
      },
    },
    downloadTitle: 'Baixar',
    platformsTitle: 'Mac e Windows',
    open: {
      title: 'Código aberto',
      points: [
        {
          title: 'Leia, altere',
          bodyHtml:
            'O Glide é gratuito e tem licença MIT. O código está no GitHub: <a href="{mac}">Mac</a> (Swift) e <a href="{windows}">Windows</a> (C#).',
        },
        {
          title: 'Conte o que não funciona',
          bodyHtml:
            'Abra uma issue no repositório da sua plataforma: <a href="{macIssues}">Mac</a> ou <a href="{windowsIssues}">Windows</a>.',
        },
        {
          title: "Sem contas, sem rastreamento",
          bodyHtml:
            "O Glide pergunta ao GitHub se há uma versão nova, e os itens da barra superior que você ativar só falam com o próprio serviço, como a Anthropic para o uso do Claude. Nada chega até nós. <a href=\"{privacy}\">Política de privacidade</a>",
        },
      ],
    },
  },

  strip: {
    label: "Uma área de trabalho com o Glide: colunas de janelas em uma faixa horizontal. Use as setas para a esquerda e para a direita para mover o foco, com Shift para mover a janela.",
    swipe: 'ou deslize com três dedos',
    tryHtml: "Experimente aqui: <kbd>←</kbd> <kbd>→</kbd> para deslizar, e adicione <kbd>Shift</kbd> para levar a janela junto.",
    prev: "Focar a janela da esquerda",
    next: "Focar a janela da direita",
    apps: {
      terminal: "Terminal",
      editor: "Editor",
      notes: "Notas",
      music: "Música",
      browser: "Navegador",
      chat: "Chat",
      mail: "E-mail",
    },
  },

  tiled: {
    label: "Janelas que se organizam sozinhas em espiral: cada nova janela divide o último bloco em dois",
    toggle: "rolagem ⇄ mosaico",
    columns: "2 ou 3 colunas",
  },

  bar: {
    label: "A barra superior do Glide: espaços de trabalho, um mapa das colunas, o app em primeiro plano, o que está tocando, uso do Claude, CPU, memória, rede, o microfone em uso, Bluetooth, o próximo evento e o relógio",
    playing: "Piano para dias de chuva",
    event: "Revisão de design",
    eventIn: "em 12 min",
    laterToday: "Mais tarde hoje",
    openCalendar: "Clique para abrir o calendário.",
    claudePlan: "Plano Claude Max",
    fiveHour: "Limite de 5 horas",
    weekly: "Limite semanal",
    used5h: "42% usado",
    usedWeek: "18% usado",
    resets5h: "Renova em 2 h 10 min · 12:00",
    resetsWeek: "Renova em 3 d 23 h · seg 9:00",
    todayInClaude: "Hoje no Claude Code",
    tokensInOut: "1,2M tokens de entrada, 310k de saída",
    sessions: "6 sessões",
    busiest: "Os que mais usam:",
    openTaskManager: "Clique para abrir o Gerenciador de Tarefas.",
    micInUse: "Microfone em uso por Navegador",
    headphones: "Fones de ouvido",
    openBluetooth: "Clique para abrir as configurações de Bluetooth.",
    today: "Hoje",
    tomorrow: "Amanhã",
    todayEvents: ["Revisão de design", "Almoço da equipe"],
    tomorrowEvents: ["Planejamento da versão"],
  },

  downloads: {
    macNote: 'macOS 27 ou posterior, Apple silicon. Assinado e notarizado pela Apple.',
    macButton: 'Baixar para Mac',
    windowsNote: 'Windows 11, x64 ou Arm. Instala sem direitos de administrador.',
    windowsWarning: 'Ainda sem assinatura de código, então o Windows SmartScreen pode avisar na primeira vez: escolha Mais informações › Executar assim mesmo.',
    windowsX64: 'Baixar (x64)',
    windowsArm: 'Baixar (Arm)',
    source: 'Código-fonte',
    releasesHtml:
      'Ambos se atualizam sozinhos. Todas as versões, com notas e checksums, estão no GitHub: <a href="{macReleases}">Mac</a>, <a href="{windowsReleases}">Windows</a>.',
  },

  parity: {
    caption:
      'O Glide para Mac e o Glide para Windows compartilham o mesmo motor e os mesmos atalhos ({macMod} no Mac, {winKey} no Windows). Isto é o que cada um faz hoje.',
    feature: 'Recurso',
    onlyDiff: "Só o que muda",
    status: {
      yes: 'Sim',
      partial: 'Em parte',
      planned: 'Planejado',
      na: 'Desnecessário',
    },
  },

  features: {
    groups: {
      tiling: 'Mosaico',
      workspaces: 'Espaços de trabalho e monitores',
      input: 'Entrada',
      appearance: 'Aparência',
      behavior: 'Comportamento',
      topBar: "Barra superior",
    },
    names: {
      columns: 'Colunas numa faixa horizontal sem fim',
      stacks: 'Pilhas: várias janelas em uma coluna',
      tabs: 'Colunas com abas',
      widths: 'Larguras predefinidas, largura total e centralização',
      tiledLayout: "Mosaico em espiral ou faixa com rolagem, por espaço de trabalho",
      tiledColumns: "Mosaico com 2 ou 3 colunas, 3 em telas ultrawide",
      tiledMoves: "Mosaico: focar e trocar por direção, ajustar divisões, ampliar um bloco",
      resize: 'Redimensionar uma coluna arrastando a borda',
      floating: 'Janelas flutuantes',
      slideAnimation: 'Animação de deslize',
      dragWindow: 'Arrastar uma janela para uma pilha, abas ou outro monitor',
      nineWorkspaces: 'Nove espaços de trabalho',
      everyMonitor: 'Todos os monitores em mosaico, cada um com seus espaços de trabalho',
      workspacesInUse: 'Espaços de trabalho em uso, na barra de menus ou na bandeja',
      workspaceNumbers: 'Número do espaço de trabalho na tela ao alternar',
      overview: 'Visão geral de todos os espaços de trabalho, filtrada ao digitar',
      livePreviews: 'Pré-visualização ao vivo das janelas na visão geral',
      shortcuts: 'Um atalho para cada ação, todos personalizáveis',
      cheatSheet: "Todos os atalhos em uma página",
      clashWarnings: 'Avisos para atalhos em conflito',
      swipe: 'Deslizar com três dedos pela faixa',
      mouseWheel: 'Roda do mouse pela faixa',
      systemShortcuts: 'Assumir os atalhos de janela do sistema',
      gap: 'Espaço entre as janelas',
      focusRingColor: 'Contorno de foco em qualquer cor',
      focusRingThickness: 'Espessura do contorno de foco',
      dimUnfocused: 'Escurecer as janelas sem foco',
      appRules: 'Regras por app: flutuar, mosaico, largura, espaço de trabalho',
      reopenApps: 'Os apps reabrem onde você os deixa',
      restoreWindows: 'Janelas restauradas quando o mosaico para ou o Glide sai',
      watchdog: 'Vigia contra travamentos que restaura as janelas',
      startAtLogin: 'Abrir ao fazer login',
      autoUpdates: 'Atualizações automáticas',
      runAsAdmin: 'Gerenciar apps executados como administrador',
      resetGlide: "Redefinir o Glide sem sair",
      settingsSearch: "Pesquisar configurações",
      reportProblem: "Relatar um problema, com o log pronto para anexar",
      languages: "Em oito idiomas, novidades incluídas",
      topBar: "Uma barra em cada monitor: espaços de trabalho, mapa das colunas, app em primeiro plano",
      barStats: "CPU, memória, GPU, disco, rede, volume e bateria, com os apps que mais consomem",
      barMedia: "O que está tocando, clique para pausar",
      barClaude: "Limites do plano do Claude e uso de hoje",
      barDevices: "Microfone e câmera em uso, dispositivos Bluetooth e a bateria deles",
      barCalendar: "Próximo evento, e o mês sob o relógio",
    },
    notes: {
      tiledLayout:
        'No Windows, Win+Ctrl+T alterna o espaço de trabalho; no Mac, ⌃⌥T. No mosaico, todas as janelas cabem na tela em espiral, sem rolagem. Cada espaço de trabalho mantém o próprio layout, e Configurações › Geral › Layout define o dos novos.',
      workspacesInUse:
        'No Windows, o ícone da bandeja mostra uma grade 3×3 dos nove espaços de trabalho, com os que estão em uso acesos. O Glide para Mac mostra os números na barra de menus.',
      livePreviews: 'No Mac, com a permissão de Gravação de Tela; sem ela, aparecem os ícones dos apps.',
      systemShortcuts: 'No Mac, os atalhos ⌃⌥ do Glide não entram em conflito com o macOS.',
      runAsAdmin: 'Só no Windows: reinicie o Glide como administrador.',
      topBar: "No Mac, a barra de menus mostra os espaços de trabalho em uso até a barra chegar.",
    },
  },

  privacy: {
    title: 'Política de privacidade | Glide',
    description: 'Como o Glide e este site tratam seus dados: o Glide não coleta nenhum.',
    heading: 'Política de privacidade',
    updated: 'Última atualização: {date}',
    intro:
      'O Glide não coleta, armazena nem compartilha nenhum dado pessoal. Seu layout, seus atalhos e suas configurações ficam no seu computador.',
    responsible: {
      title: 'Responsável',
      bodyHtml:
        'O Glide é um software de código aberto feito por <a href="{maintainerUrl}">{maintainer}</a> como {brand}. Para qualquer dúvida sobre privacidade, abra uma issue no <a href="{macIssues}">GitHub</a>.',
    },
    apps: {
      title: 'Os apps do Glide',
      stores: {
        title: 'O que eles armazenam',
        bodyHtml:
          'Suas configurações, atalhos, regras de apps e o layout das janelas são salvos somente no seu computador: nas preferências do macOS para o Glide no Mac e em <span class="path">{appData}</span> no Windows. O Glide para Windows também guarda um registro em <span class="path">{localAppData}</span>, que fica no seu PC.',
      },
      updates: {
        title: 'Verificação de atualizações',
        bodyHtml:
          'Para se manter atualizado, o Glide pergunta ao GitHub cerca de uma vez por dia se há uma versão nova e a baixa do GitHub quando você a instala. Essa solicitação leva a versão do Glide e, como qualquer solicitação, seu endereço IP; nada mais é enviado, e nós não o recebemos. O GitHub a trata conforme a <a href="{githubPrivacy}">Declaração Geral de Privacidade do GitHub</a>. Desative a verificação nos Ajustes do Glide, em Atualizações.',
      },
      doesNot: {
        title: 'O que os apps não fazem',
        items: [
          'Não coletam dados pessoais, dados de uso nem identificadores.',
          'Não incluem análises, publicidade nem rastreamento de nenhum tipo.',
          'Não leem o conteúdo das suas janelas nem o que você digita. O Glide só observa os próprios atalhos.',
        ],
      },
      permissions: {
        title: 'Permissões no Mac',
        body: 'O Glide precisa da permissão de Acessibilidade para ler a posição das janelas e mover, redimensionar e dar foco a elas. A Gravação de Tela é opcional e serve apenas para desenhar as pré-visualizações das janelas na visão geral; as imagens nunca saem do seu Mac.',
      },
    },
    topBar: {
      title: "A barra superior no Windows",
      bodyHtml:
        "Os itens da barra só mostram o que você ativar. O uso do Claude lê o login do Claude Code no seu PC e o envia só para a Anthropic, para consultar o uso do seu plano, conforme a política de privacidade da própria Anthropic; o Glide nunca o renova, e os logs do Claude Code, de onde vêm os tokens de hoje, ficam no seu PC. Os links de calendário que você colar são baixados do próprio endereço. Todo o resto (os calendários das contas do Windows, o que está tocando, Bluetooth, microfone e câmera, CPU e o resto) é lido do Windows e fica no seu PC.",
    },
    website: {
      title: 'Este site',
      bodyHtml:
        'Este site não usa cookies, análises nem rastreadores, e suas fontes são servidas do mesmo lugar que o site. Ele é hospedado no GitHub Pages, e os botões de download consultam o GitHub, pelo seu navegador, sobre a versão mais recente. O GitHub pode tratar seu endereço IP nos registros do servidor por segurança e para entregar o site, conforme descrito na <a href="{githubPrivacy}">Declaração Geral de Privacidade do GitHub</a>.',
    },
    rights: {
      title: 'Seus direitos',
      bodyHtml:
        'Segundo o GDPR, você pode solicitar acesso, correção ou exclusão dos dados pessoais que tenhamos sobre você; como o Glide não nos envia nenhum, normalmente não temos nenhum. Você também pode apresentar uma reclamação à autoridade espanhola de proteção de dados, a <a href="{aepd}">Agencia Española de Protección de Datos</a>.',
    },
  },
};
