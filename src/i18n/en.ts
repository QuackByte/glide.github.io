// English copy, and the shape every language file must follow (`Messages` is derived from this
// object, so a key missing from another language fails `npm run check`).
//
// HOW TO TRANSLATE
//   Copy the values only; keep every key, and keep the order. Product names (Glide, Mac,
//   Windows, GitHub) and keyboard symbols stay as they are unless your language writes them
//   differently. Strings are plain TypeScript strings: use "double quotes" or `backticks`
//   if the text contains a straight apostrophe, and \n is not needed anywhere.
//
// PLAIN vs. HTML STRINGS
//   Keys ending in `Html` are small HTML strings, rendered as markup. They may contain only:
//       <a href="{mac}">text</a>     a link. Translate the text, never touch the href.
//       <kbd>{macMod}</kbd>          a keyboard key.
//       <span class="path">…</span>  a file path.
//   Every other key is plain text (don't write HTML in it; `&` and `<` are fine).
//
// {TOKENS}
//   Anything in {curly braces} is replaced when the page is built, in both plain and HTML
//   strings. Keep the tokens exactly as written; move them wherever your grammar needs them.
//   The full list is `tokens()` in src/i18n.ts. The ones used below:
//     {mac} {windows}                     GitHub repositories of the two apps
//     {macReleases} {windowsReleases}     their release pages
//     {macIssues} {windowsIssues}         their issue trackers
//     {privacy}                           this site's privacy policy, in the same language
//     {maintainer} {maintainerUrl} {brand}
//     {githubPrivacy} {aepd}              external privacy pages
//     {macMod} {macOverview}              ⌃⌥ and ⌃⌥O
//     {winKey} {winOverview}              Win and Win+Tab
//     {macTiled} {macTiledColumns}        ⌃⌥T and ⌃⌥G
//     {winTiled} {winTiledColumns}        Win+Ctrl+T and Win+Ctrl+G
//     {winBar} {winReset}                 Win+Ctrl+B and Win+Ctrl+Shift+Backspace
//     {appData} {localAppData}            Windows folders shown in the privacy policy
//     {date}                              only in privacy.updated: the formatted date
//
// The Mac and Windows feature table: names and notes are keyed by the ids in
// src/data/features.ts. Statuses (yes, planned…) live there; only the words live here.

import type { FeatureId, GroupId, NotedFeatureId, Status } from '../data/features';

export const en = {
  // <html> and the page chrome
  site: {
    skip: 'Skip to content',
  },
  header: {
    mainNav: 'Main',
    // The site's top bar works like Glide's: each section is a numbered workspace.
    sections: {
      glide: 'Glide',
      new: 'Top bar',
      tiling: 'Tiled',
      keys: 'Shortcuts',
      download: 'Download',
      platforms: 'Mac & Windows',
    },
    // Tooltip on the numbered sections.
    jump: 'Press 1 to 6 to jump here',
    darkTheme: 'Dark theme',
    source: 'Source',
    // Label of the language picker; the language names themselves are never translated.
    language: 'Language',
  },
  footer: {
    madeBy: 'A Quackbyte app.',
    license: 'Open source, MIT license',
    privacy: 'Privacy policy',
  },

  home: {
    title: 'Glide: a scrolling and tiling window manager for Mac and Windows',
    description:
      'Glide lays your windows out as columns on an endless horizontal strip that you glide through with the keyboard, or tiles them all on one screen. Free and open source.',
    hero: {
      title: 'Your windows, in a row. Glide.',
      lede: 'Glide puts every window in a column on an endless horizontal strip and moves you through them with the keyboard or trackpad. Or tile a workspace so every window fits on screen. For Mac and Windows.',
      download: 'Download free',
      meta: 'Open source, MIT license. Scrolls like niri and PaperWM, tiles like a dwindle layout.',
      badge: 'New on Windows: a bar for every monitor',
    },
    how: {
      title: 'How it works',
      steps: [
        {
          title: 'Every window is a column',
          body: 'New windows open to the right of the one you’re using. Columns fill the screen’s height in set widths: ⅓, ½, ⅔ or full.',
        },
        {
          title: 'Glide along the strip',
          body: 'The arrow keys take you from column to column, and the strip scrolls just enough to show the one in focus.',
        },
        {
          title: 'Arrange without dragging',
          body: 'Add Shift to take the window with you. Stack windows in a column, turn them into tabs, or send them to another workspace.',
        },
      ],
    },
    tiling: {
      title: 'Or tile it all on one screen',
      lede: 'Want every window in sight? Switch any workspace to the tiled layout and Glide fits them all on screen, with nothing to scroll. Switch back and they keep their order.',
      points: [
        {
          title: 'A spiral that tiles itself',
          bodyHtml:
            'One window fills the screen and two share it. From the third on, the last tile splits again, top and bottom, then side by side. No trees to manage.',
        },
        {
          title: 'Two columns, or three',
          bodyHtml:
            '<kbd>{macTiledColumns}</kbd> or <kbd>{winTiledColumns}</kbd> switches between 2 and 3 columns. On an ultrawide display, Glide picks 3 for you.',
        },
        {
          title: 'Move by direction',
          bodyHtml:
            'The arrows focus the tile on that side, and Shift swaps it there. Resize a split to ⅓, ½ or ⅔, zoom a tile to fill the screen, and keep windows together as tabs.',
        },
        {
          title: 'One layout per workspace',
          bodyHtml:
            'Each workspace on each display keeps its own layout, even after a restart: your editor and terminals tiled on one, a scrolling strip of browsers on the next.',
        },
      ],
    },
    fresh: {
      eyebrow: 'New on Windows',
      title: 'A bar for every monitor',
      lede: 'Glide for Windows now has its own top bar: where you are on the left, the app in front in the middle, and whatever you want to keep an eye on at the right. Hover over anything for more.',
      setupHtml:
        'Turn it on in Settings › Top bar, or with <kbd>{winBar}</kbd>. Choose the items and their order, the bar’s position, size and colors, and which monitors have one. Windows tile beside it, and it steps aside for full-screen apps.',
      mac: 'Coming to Glide for Mac',
      callouts: [
        {
          title: 'Where you are',
          body: 'Your workspaces, a map of the columns with the ones on screen lit, the windows’ icons and the layout. Click any of them to go there.',
        },
        {
          title: 'The app in front',
          body: 'By the name Windows shows for it: “Terminal”, not “Windows Terminal Host”.',
        },
        {
          title: 'What you pick',
          body: 'What’s playing, Claude usage, CPU, memory, GPU, disk, network, Bluetooth, volume, battery, microphone and camera, your next event and the clock.',
        },
      ],
      items: [
        {
          title: 'Your Claude limits',
          bodyHtml:
            'With Claude Code signed in on your PC, two small bars show how much of your 5-hour and weekly limits you’ve used. Hover for when each resets, and today’s tokens.',
        },
        {
          title: 'Your next meeting',
          bodyHtml:
            'The event going on or coming up, from the accounts in Windows or any calendar link you paste, with how long until it starts. Click to join. The clock’s card shows the month.',
        },
        {
          title: 'Microphone, camera, Bluetooth',
          bodyHtml:
            'An amber icon while any app uses your microphone or camera, and which app it is. Bluetooth devices show their battery and turn amber when one runs low.',
        },
        {
          title: 'Which app is busy',
          bodyHtml:
            'Hover over CPU or memory for the busiest apps, with bars. Click a figure to open Task Manager, Settings or the calendar.',
        },
        {
          title: 'Reset without quitting',
          bodyHtml:
            '<kbd>{winReset}</kbd>, or Reset Glide in the tray menu, puts every window back in place and restarts the shortcuts, for when something goes wrong.',
        },
        {
          title: 'Search Settings',
          bodyHtml: 'The search box in Settings finds any setting on any page, in any of Glide’s eight languages.',
        },
      ],
    },
    keyboard: {
      title: 'Made for the keyboard',
      points: [
        {
          title: 'One chord for everything',
          bodyHtml: 'Everything starts with <kbd>{macMod}</kbd> on Mac and <kbd>{winKey}</kbd> on Windows. Every shortcut can be changed.',
        },
        {
          title: 'Nine workspaces and an overview',
          bodyHtml:
            'Each workspace is its own strip. <kbd>{macOverview}</kbd> or <kbd>{winOverview}</kbd> shows them all; type to find a window.',
        },
        {
          title: 'Never lose a window',
          bodyHtml: 'Turn Glide off or quit it and every window comes back on screen. If Glide crashes, a watchdog does the same.',
        },
      ],
      // The shortcut sheet beside the points: the default keys of a few actions.
      sheet: {
        caption: 'The defaults. Change any of them in Settings.',
        action: 'Action',
        notYet: 'Not yet',
        actions: {
          focus: 'Focus the column on either side',
          move: 'Move the column',
          workspace: 'Go to workspace 1 to 9',
          send: 'Send the window to a workspace',
          width: 'Cycle the width: ⅓, ½, ⅔',
          tiled: 'Switch between scrolling and tiled',
          zoom: 'Full width, or full screen when tiled',
          overview: 'Overview of every workspace',
          bar: 'Show or hide the top bar',
          cheat: 'Every shortcut on one page',
        },
      },
    },
    downloadTitle: 'Download',
    platformsTitle: 'Mac and Windows',
    open: {
      title: 'Open source',
      points: [
        {
          title: 'Read it, change it',
          bodyHtml:
            'Glide is free and MIT licensed. The code is on GitHub: <a href="{mac}">Mac</a> (Swift) and <a href="{windows}">Windows</a> (C#).',
        },
        {
          title: 'Tell us what breaks',
          bodyHtml:
            'Open an issue in your platform’s repository: <a href="{macIssues}">Mac</a> or <a href="{windowsIssues}">Windows</a>.',
        },
        {
          title: 'No accounts, no tracking',
          bodyHtml:
            'Glide asks GitHub whether there’s a newer version, and the top bar items you turn on talk only to their own service, such as Anthropic for Claude usage. Nothing comes to us. <a href="{privacy}">Privacy policy</a>',
        },
      ],
    },
  },

  strip: {
    label: 'A desktop with Glide: columns of windows on a horizontal strip. Use the left and right arrow keys to move the focus, with Shift to move the window.',
    swipe: 'or swipe three fingers',
    tryHtml: 'Try it here: <kbd>←</kbd> <kbd>→</kbd> glide, add <kbd>Shift</kbd> to take the window along.',
    prev: 'Focus the window on the left',
    next: 'Focus the window on the right',
    // Names on the windows' title bars in the demos.
    apps: {
      terminal: 'Terminal',
      editor: 'Editor',
      notes: 'Notes',
      music: 'Music',
      browser: 'Browser',
      chat: 'Chat',
      mail: 'Mail',
    },
  },

  tiled: {
    label: 'Windows tiling themselves in a spiral: each new window splits the last tile in two',
    toggle: 'scrolling ⇄ tiled',
    columns: '2 or 3 columns',
  },

  // The top bar drawing in the "New on Windows" section. Made-up figures, events and track;
  // the card wording is Glide for Windows' own (src/Glide.Core/Strings*.cs in that repo).
  bar: {
    label: "Glide’s top bar: workspaces, a map of the columns, the app in front, what’s playing, Claude usage, CPU, memory, network, the microphone in use, Bluetooth, the next event and the clock",
    playing: "Rainy day piano",
    event: "Design review",
    eventIn: "in 12 min",
    laterToday: "Later today",
    openCalendar: "Click to open the calendar.",
    claudePlan: "Claude Max plan",
    fiveHour: "5-hour limit",
    weekly: "Weekly limit",
    used5h: "42% used",
    usedWeek: "18% used",
    resets5h: "Resets in 2 h 10 min · 12:00",
    resetsWeek: "Resets in 3 d 23 h · Mon 9:00",
    todayInClaude: "Today in Claude Code",
    tokensInOut: "1.2M tokens in, 310k out",
    sessions: "6 sessions",
    busiest: "Using the most:",
    openTaskManager: "Click to open Task Manager.",
    micInUse: "Microphone in use by Browser",
    headphones: "Headphones",
    openBluetooth: "Click to open Bluetooth settings.",
    today: "Today",
    tomorrow: "Tomorrow",
    todayEvents: ["Design review", "Team lunch"],
    tomorrowEvents: ["Release planning"],
  },

  downloads: {
    macNote: 'macOS 27 or later, Apple silicon. Signed and notarized by Apple.',
    macButton: 'Download for Mac',
    windowsNote: 'Windows 11, x64 or Arm. Installs without administrator rights.',
    windowsWarning: 'Not code-signed yet, so Windows SmartScreen may warn the first time: choose More info › Run anyway.',
    windowsX64: 'Download (x64)',
    windowsArm: 'Download (Arm)',
    source: 'Source code',
    releasesHtml:
      'Both keep themselves up to date. Every release, with its notes and checksums, is on GitHub: <a href="{macReleases}">Mac</a>, <a href="{windowsReleases}">Windows</a>.',
  },

  parity: {
    caption:
      'Glide for Mac and Glide for Windows share one engine and the same shortcuts ({macMod} on Mac, {winKey} on Windows). This is what each does today.',
    feature: 'Feature',
    onlyDiff: 'Only what differs',
    status: {
      yes: 'Yes',
      partial: 'Partly',
      planned: 'Planned',
      na: 'Not needed',
    } satisfies Record<Status, string>,
  },

  features: {
    groups: {
      tiling: 'Tiling',
      workspaces: 'Workspaces and monitors',
      input: 'Input',
      appearance: 'Appearance',
      behavior: 'Behavior',
      topBar: 'Top bar',
    } satisfies Record<GroupId, string>,
    names: {
      columns: 'Columns on an endless horizontal strip',
      stacks: 'Stacks: several windows in one column',
      tabs: 'Tabbed columns',
      widths: 'Width presets, full width and centering',
      tiledLayout: 'Tiled spiral layout, or the scrolling strip, per workspace',
      tiledColumns: 'Tiled with 2 or 3 columns, 3 on ultrawide displays',
      tiledMoves: 'Tiled: focus and swap by direction, resize splits, zoom a tile',
      resize: 'Resize a column by dragging its edge',
      floating: 'Floating windows',
      slideAnimation: 'Slide animation',
      dragWindow: 'Drag a window into a stack, tabs or another monitor',
      nineWorkspaces: 'Nine workspaces',
      everyMonitor: 'Every monitor tiled, with its own workspaces',
      workspacesInUse: 'Workspaces in use, in the menu bar or tray',
      workspaceNumbers: 'Workspace numbers on screen when switching',
      overview: 'Overview of every workspace, filtered by typing',
      livePreviews: 'Live window previews in the overview',
      shortcuts: 'A shortcut for every action, all rebindable',
      cheatSheet: 'Every shortcut on one page',
      clashWarnings: 'Warnings for shortcuts that clash',
      swipe: 'Three-finger swipe along the strip',
      mouseWheel: 'Mouse wheel along the strip',
      systemShortcuts: 'Take over the system’s window shortcuts',
      gap: 'Gap between windows',
      focusRingColor: 'Focus ring in any color',
      focusRingThickness: 'Focus ring thickness',
      dimUnfocused: 'Dim unfocused windows',
      appRules: 'Per-app rules: float, tile, width, workspace',
      reopenApps: 'Apps reopen where you keep them',
      restoreWindows: 'Windows put back when tiling stops or Glide quits',
      watchdog: 'Crash watchdog that puts windows back',
      startAtLogin: 'Start at login',
      autoUpdates: 'Automatic updates',
      runAsAdmin: 'Manage apps running as administrator',
      resetGlide: 'Reset Glide without quitting',
      settingsSearch: 'Search settings',
      reportProblem: 'Report a Problem, with the log ready to attach',
      languages: 'In eight languages, What’s New included',
      topBar: 'A bar on each monitor: workspaces, the columns map, the app in front',
      barStats: 'CPU, memory, GPU, disk, network, volume and battery, with the busiest apps',
      barMedia: 'What’s playing, click to pause',
      barClaude: 'Claude plan limits and today’s usage',
      barDevices: 'Microphone and camera in use, Bluetooth devices and their battery',
      barCalendar: 'Next event, and the month under the clock',
    } satisfies Record<FeatureId, string>,
    notes: {
      tiledLayout:
        'On Windows, Win+Ctrl+T switches the workspace; on Mac, ⌃⌥T. In the tiled layout every window fits on screen in a spiral, with no scrolling. Each workspace keeps its own layout, and Settings › General › Layout sets what new ones start with.',
      workspacesInUse:
        'On Windows the tray icon shows a 3×3 grid of the nine workspaces, with the ones in use lit. Glide for Mac shows their numbers in the menu bar.',
      livePreviews: 'On Mac, with the Screen Recording permission; app icons without it.',
      systemShortcuts: 'On Mac, Glide’s ⌃⌥ shortcuts don’t clash with macOS.',
      runAsAdmin: 'Windows only: restart Glide as administrator.',
      topBar: 'On Mac, the menu bar shows the workspaces in use until the bar arrives.',
    } satisfies Record<NotedFeatureId, string>,
  },

  privacy: {
    title: 'Privacy policy | Glide',
    description: 'How Glide and this website handle your data: Glide collects none.',
    heading: 'Privacy policy',
    updated: 'Last updated {date}',
    intro:
      'Glide doesn’t collect, store or share any personal data. Your layout, shortcuts and settings stay on your computer.',
    responsible: {
      title: 'Who is responsible',
      bodyHtml:
        'Glide is open-source software made by <a href="{maintainerUrl}">{maintainer}</a> as {brand}. For any privacy question, open an issue on <a href="{macIssues}">GitHub</a>.',
    },
    apps: {
      title: 'The Glide apps',
      stores: {
        title: 'What they store',
        bodyHtml:
          'Your settings, shortcuts, app rules and window layout are saved only on your computer: in macOS’s preferences for Glide on Mac, and in <span class="path">{appData}</span> on Windows. Glide for Windows also keeps a log in <span class="path">{localAppData}</span>, which stays on your PC.',
      },
      updates: {
        title: 'Update checks',
        bodyHtml:
          'To keep itself up to date, Glide asks GitHub about once a day whether there’s a newer release, and downloads it from GitHub when you install it. That request carries Glide’s version and, like any request, your IP address; nothing else is sent, and we don’t receive it. GitHub handles it under the <a href="{githubPrivacy}">GitHub General Privacy Statement</a>. Turn the check off in Glide’s Settings, under Updates.',
      },
      doesNot: {
        title: 'What the apps don’t do',
        items: [
          'They don’t collect personal data, usage data or identifiers.',
          'They don’t include analytics, advertising or tracking of any kind.',
          'They don’t read the contents of your windows or what you type. Glide watches only its own shortcuts.',
        ],
      },
      permissions: {
        title: 'Permissions on Mac',
        body: 'Glide needs the Accessibility permission to read window positions and move, resize and focus windows. Screen Recording is optional and only draws window previews in the overview; the images never leave your Mac.',
      },
    },
    topBar: {
      title: 'The top bar on Windows',
      bodyHtml:
        'The bar’s items show only what you turn on. Claude usage reads Claude Code’s sign-in on your PC and sends it only to Anthropic, to ask for your plan’s usage, under Anthropic’s own privacy policy; Glide never renews it, and Claude Code’s logs, which give today’s tokens, stay on your PC. Calendar links you paste are fetched from their own address. Everything else (the calendars of accounts in Windows, what’s playing, Bluetooth, the microphone and camera, CPU and the rest) is read from Windows and stays on your PC.',
    },
    website: {
      title: 'This website',
      bodyHtml:
        'This website doesn’t use cookies, analytics or trackers, and its fonts are served from the same place as the site. It is hosted on GitHub Pages, and the download buttons ask GitHub for the latest release from your browser. GitHub may process your IP address in server logs for security and to deliver the site, as described in the <a href="{githubPrivacy}">GitHub General Privacy Statement</a>.',
    },
    rights: {
      title: 'Your rights',
      bodyHtml:
        'Under the GDPR you can ask to access, correct or delete personal data we hold about you; since Glide sends us none, we normally hold none. You can also complain to the Spanish data protection authority, the <a href="{aepd}">Agencia Española de Protección de Datos</a>.',
    },
  },
};

export type Messages = typeof en;
