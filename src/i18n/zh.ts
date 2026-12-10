// Simplified Chinese (mainland China) copy. See en.ts for how the strings, `Html` keys and {tokens} work.

import type { Messages } from './en';

export const zh: Messages = {
  site: {
    skip: '跳到内容',
  },
  header: {
    mainNav: '主导航',
    sections: {
      glide: "Glide",
      new: "顶部栏",
      tiling: "平铺",
      keys: "快捷键",
      download: "下载",
      platforms: "Mac 和 Windows",
    },
    jump: "按 1 到 6 跳到这里",
    darkTheme: "深色主题",
    source: '源代码',
    // Label of the language picker; the language names themselves are never translated.
    language: '语言',
  },
  footer: {
    madeBy: 'Quackbyte 出品的 App。',
    license: '开源，MIT 许可证',
    privacy: '隐私政策',
  },

  home: {
    title: 'Glide：适用于 Mac 和 Windows 的滚动式与平铺式窗口管理器',
    description:
      'Glide 把窗口排成一条无限延伸的横向条带上的多个列，用键盘就能在其中滑动穿梭，也可以把它们全部平铺在一个屏幕上。免费且开源。',
    hero: {
      title: '窗口排成一行，轻松滑动。Glide。',
      lede: 'Glide 把每个窗口放进无限延伸的横向条带上的一列，让你用键盘或触控板在窗口间穿梭。也可以把工作区切换为平铺，让所有窗口都显示在屏幕上。适用于 Mac 和 Windows。',
      download: '免费下载',
      meta: '开源，MIT 许可证。滚动灵感来自 niri 和 PaperWM，螺旋平铺则类似 dwindle 布局。',
      badge: "Windows 新功能：每台显示器一条栏",
    },
    how: {
      title: '工作原理',
      steps: [
        {
          title: '每个窗口都是一列',
          body: '新窗口会在你正在使用的窗口右侧打开。每一列都与屏幕等高，宽度可选固定值：⅓、½、⅔ 或全宽。',
        },
        {
          title: '沿着条带滑动',
          body: '用方向键在各列之间切换，条带只会滚动到刚好显示出聚焦的那一列。',
        },
        {
          title: '无需拖动即可整理',
          body: '加按 Shift 就能带着窗口一起移动。你可以把多个窗口堆叠在一列中、变成标签页，或发送到另一个工作区。',
        },
      ],
    },
    tiling: {
      title: "或者，全部平铺在一个屏幕上",
      lede: "想一眼看到所有窗口？把任意工作区切换为平铺布局，Glide 会让它们全部显示在屏幕上，无需滚动。切换回来，窗口顺序保持不变。",
      points: [
        {
          title: "自动排列的螺旋",
          bodyHtml:
            "一个窗口占满屏幕，两个窗口平分屏幕。从第三个开始，最后一个图块会再次分割，先上下，再左右，交替进行。无需管理任何树结构。",
        },
        {
          title: "两列或三列",
          bodyHtml:
            "<kbd>{macTiledColumns}</kbd> 或 <kbd>{winTiledColumns}</kbd> 可在 2 列和 3 列之间切换。在超宽显示器上，Glide 会自动选择 3 列。",
        },
        {
          title: "按方向移动",
          bodyHtml:
            "方向键聚焦该方向上的图块，加上 Shift 则与其交换位置。可将分割调整为 ⅓、½ 或 ⅔，把图块放大到全屏，还能把窗口合并为标签页。",
        },
        {
          title: "每个工作区一种布局",
          bodyHtml:
            "每个显示器上的每个工作区都保留自己的布局，重启后也不变：一个工作区平铺编辑器和终端，下一个则是一排可滚动的浏览器。",
        },
      ],
    },
    fresh: {
      eyebrow: "Windows 新功能",
      title: "每台显示器一条栏",
      lede: "Glide for Windows 现在有了自己的顶部栏：左边是你所在的位置，中间是前台应用，右边是你想留意的一切。把指针悬停在任何项目上可以看到更多。",
      setupHtml: "在“设置 › 顶部栏”中打开，或按 <kbd>{winBar}</kbd>。可以选择显示的项目及其顺序、栏的位置、大小和颜色，以及哪些显示器显示它。窗口会在它旁边平铺，全屏应用出现时它会让开。",
      mac: "即将登陆 Glide for Mac",
      callouts: [
        {
          title: "你所在的位置",
          body: "你的工作区、列的地图（屏幕上的列会高亮）、窗口图标和布局。点击任意一个即可前往。",
        },
        {
          title: "前台应用",
          body: "使用 Windows 显示的名称：是“终端”，而不是“Windows Terminal Host”。",
        },
        {
          title: "你选择的内容",
          body: "正在播放的内容、Claude 用量、CPU、内存、GPU、磁盘、网络、蓝牙、音量、电池、麦克风和摄像头、下一个日程和时钟。",
        },
      ],
      items: [
        {
          title: "你的 Claude 限额",
          bodyHtml: "只要电脑上的 Claude Code 已登录，两条小进度条就会显示你已用掉多少 5 小时限额和每周限额。悬停可查看各自的重置时间和今天的 token 数。",
        },
        {
          title: "你的下一场会议",
          bodyHtml: "来自 Windows 中的账户或你粘贴的任何日历链接，显示正在进行或即将开始的日程，以及距开始还有多久。点击即可加入。时钟卡片会显示整月日历。",
        },
        {
          title: "麦克风、摄像头、蓝牙",
          bodyHtml: "有应用正在使用麦克风或摄像头时会显示琥珀色图标，并告诉你是哪个应用。蓝牙设备会显示电量，电量低时变为琥珀色。",
        },
        {
          title: "哪个应用最忙",
          bodyHtml: "悬停在 CPU 或内存上，用条形图查看占用最多的应用。点击数值可打开任务管理器、设置或日历。",
        },
        {
          title: "无需退出即可重置",
          bodyHtml: "按 <kbd>{winReset}</kbd>，或在通知区域菜单中选择“重置 Glide”，即可把每个窗口放回原位并重新启动快捷键，在出问题时使用。",
        },
        {
          title: "搜索设置",
          bodyHtml: "“设置”中的搜索框能在任何页面找到任何设置，Glide 的八种语言都支持。",
        },
      ],
    },
    keyboard: {
      title: '为键盘而生',
      points: [
        {
          title: '一组按键，掌控一切',
          bodyHtml: '在 Mac 上以 <kbd>{macMod}</kbd> 开头，在 Windows 上以 <kbd>{winKey}</kbd> 开头。所有快捷键都可以更改。',
        },
        {
          title: '九个工作区和一个概览',
          bodyHtml:
            '每个工作区都有自己的条带。按 <kbd>{macOverview}</kbd> 或 <kbd>{winOverview}</kbd> 即可查看全部，输入文字就能找到窗口。',
        },
        {
          title: '窗口绝不丢失',
          bodyHtml: '关闭或退出 Glide 后，所有窗口都会回到屏幕上。即使 Glide 崩溃，看门狗程序也会做同样的事。',
        },
      ],
      sheet: {
        caption: "默认快捷键。可以在“设置”中更改任何一个。",
        action: "操作",
        notYet: "暂不支持",
        actions: {
          focus: "聚焦左侧或右侧的列",
          move: "移动列",
          workspace: "前往工作区 1 到 9",
          send: "把窗口发送到工作区",
          width: "切换宽度：⅓、½、⅔",
          tiled: "在滚动和平铺之间切换",
          zoom: "全宽，平铺时为全屏",
          overview: "所有工作区的概览",
          bar: "显示或隐藏顶部栏",
          cheat: "在一页上查看所有快捷键",
        },
      },
    },
    downloadTitle: '下载',
    platformsTitle: 'Mac 和 Windows',
    open: {
      title: '开源',
      points: [
        {
          title: '随意阅读，随意修改',
          bodyHtml:
            'Glide 免费，采用 MIT 许可证。代码托管在 GitHub 上：<a href="{mac}">Mac</a> 版（Swift）和 <a href="{windows}">Windows</a> 版（C#）。',
        },
        {
          title: '出了问题请告诉我们',
          bodyHtml:
            '请在对应平台的仓库中提交 issue：<a href="{macIssues}">Mac</a> 或 <a href="{windowsIssues}">Windows</a>。',
        },
        {
          title: "无账户，无跟踪",
          bodyHtml:
            "Glide 会向 GitHub 询问是否有新版本，而你打开的顶部栏项目只与各自的服务通信，比如 Claude 用量只与 Anthropic 通信。我们收不到任何东西。<a href=\"{privacy}\">隐私政策</a>",
        },
      ],
    },
  },

  strip: {
    label: "装有 Glide 的桌面：水平条带上的一列列窗口。用左右方向键移动焦点，加按 Shift 可移动窗口。",
    swipe: '或用三指轻扫',
    tryHtml: "在这里试试：<kbd>←</kbd> <kbd>→</kbd> 滑动，加按 <kbd>Shift</kbd> 带着窗口一起走。",
    prev: "聚焦左边的窗口",
    next: "聚焦右边的窗口",
    apps: {
      terminal: "终端",
      editor: "编辑器",
      notes: "备忘录",
      music: "音乐",
      browser: "浏览器",
      chat: "聊天",
      mail: "邮件",
    },
  },

  tiled: {
    label: "以螺旋方式自动平铺的窗口：每个新窗口把最后一个图块一分为二",
    toggle: "滚动 ⇄ 平铺",
    columns: "2 列或 3 列",
  },

  bar: {
    label: "Glide 的顶部栏：工作区、列的地图、前台应用、正在播放的内容、Claude 用量、CPU、内存、网络、正在使用的麦克风、蓝牙、下一个日程和时钟",
    playing: "雨天钢琴曲",
    event: "设计评审",
    eventIn: "12 分钟后",
    laterToday: "今天稍后",
    openCalendar: "点击打开日历。",
    claudePlan: "Claude Max 套餐",
    fiveHour: "5 小时限额",
    weekly: "每周限额",
    used5h: "已用 42%",
    usedWeek: "已用 18%",
    resets5h: "2 小时 10 分钟后重置 · 12:00",
    resetsWeek: "3 天 23 小时后重置 · 周一 9:00",
    todayInClaude: "今天的 Claude Code",
    tokensInOut: "输入 1.2M 个 token，输出 310k",
    sessions: "6 个会话",
    busiest: "占用最多的应用：",
    openTaskManager: "点击打开任务管理器。",
    micInUse: "浏览器 正在使用麦克风",
    headphones: "耳机",
    openBluetooth: "点击打开蓝牙设置。",
    today: "今天",
    tomorrow: "明天",
    todayEvents: ["设计评审", "团队午餐"],
    tomorrowEvents: ["版本规划"],
  },

  downloads: {
    macNote: 'macOS 27 或更高版本，Apple 芯片。已由 Apple 签名并公证。',
    macButton: '下载 Mac 版',
    windowsNote: 'Windows 11，x64 或 Arm。无需管理员权限即可安装。',
    windowsWarning: '尚未进行代码签名，因此首次运行时 Windows SmartScreen 可能会发出警告：请选择“更多信息”›“仍要运行”。',
    windowsX64: '下载（x64）',
    windowsArm: '下载（Arm）',
    source: '源代码',
    releasesHtml:
      '两个版本都会自动保持最新。每个版本的更新说明和校验和都发布在 GitHub 上：<a href="{macReleases}">Mac</a>、<a href="{windowsReleases}">Windows</a>。',
  },

  parity: {
    caption:
      'Mac 版和 Windows 版 Glide 共用同一个引擎和同样的快捷键（Mac 上是 {macMod}，Windows 上是 {winKey}）。下表列出了两者目前各自支持的功能。',
    feature: '功能',
    onlyDiff: "只看差异",
    status: {
      yes: '支持',
      partial: '部分支持',
      planned: '计划中',
      na: '无需支持',
    },
  },

  features: {
    groups: {
      tiling: '平铺',
      workspaces: '工作区和显示器',
      input: '输入',
      appearance: '外观',
      behavior: '行为',
      topBar: "顶部栏",
    },
    names: {
      columns: '无限延伸的横向条带上的列',
      stacks: '堆叠：多个窗口放在同一列',
      tabs: '标签页列',
      widths: '预设宽度、全宽和居中',
      tiledLayout: "螺旋平铺布局或滚动条带，按工作区设置",
      tiledColumns: "平铺为 2 列或 3 列，超宽显示器上为 3 列",
      tiledMoves: "平铺：按方向聚焦和交换、调整分割、放大图块",
      resize: '拖动列的边缘来调整大小',
      floating: '浮动窗口',
      slideAnimation: '滑动动画',
      dragWindow: '将窗口拖入堆叠、标签页或另一个显示器',
      nineWorkspaces: '九个工作区',
      everyMonitor: '每个显示器都有平铺和各自的工作区',
      workspacesInUse: '在菜单栏或通知区域中显示正在使用的工作区',
      workspaceNumbers: '切换时在屏幕上显示工作区编号',
      overview: '所有工作区的概览，输入文字即可筛选',
      livePreviews: '概览中的实时窗口预览',
      shortcuts: '每个操作都有快捷键，且均可重新设定',
      cheatSheet: "在一页上查看所有快捷键",
      clashWarnings: '快捷键冲突提示',
      swipe: '三指轻扫沿条带滑动',
      mouseWheel: '用鼠标滚轮沿条带滑动',
      systemShortcuts: '接管系统的窗口快捷键',
      gap: '窗口间距',
      focusRingColor: '任意颜色的焦点环',
      focusRingThickness: '焦点环粗细',
      dimUnfocused: '调暗未聚焦的窗口',
      appRules: '按 App 设置规则：浮动、平铺、宽度、工作区',
      reopenApps: 'App 在你放置的位置重新打开',
      restoreWindows: '停止平铺或退出 Glide 时窗口复位',
      watchdog: '崩溃看门狗，让窗口复位',
      startAtLogin: '登录时启动',
      autoUpdates: '自动更新',
      runAsAdmin: '管理以管理员身份运行的 App',
      resetGlide: "无需退出即可重置 Glide",
      settingsSearch: "搜索设置",
      reportProblem: "报告问题，日志已备好可附上",
      languages: "支持八种语言，包括新功能介绍",
      topBar: "每台显示器一条栏：工作区、列的地图、前台应用",
      barStats: "CPU、内存、GPU、磁盘、网络、音量和电池，以及占用最多的应用",
      barMedia: "正在播放的内容，点击即可暂停",
      barClaude: "Claude 套餐限额和今天的用量",
      barDevices: "正在使用的麦克风和摄像头、蓝牙设备及其电量",
      barCalendar: "下一个日程，以及时钟下的月历",
    },
    notes: {
      tiledLayout:
        '在 Windows 上按 Win+Ctrl+T 切换工作区，在 Mac 上按 ⌃⌥T。平铺布局中所有窗口以螺旋方式排满屏幕，无需滚动。每个工作区都会保留自己的布局，“设置 › 常规 › 布局”可决定新工作区的初始布局。',
      workspacesInUse:
        '在 Windows 上，通知区域图标会以 3×3 网格显示九个工作区，正在使用的会亮起。Mac 版 Glide 则在菜单栏中显示它们的编号。',
      livePreviews: '在 Mac 上需要屏幕录制权限；没有该权限时显示 App 图标。',
      systemShortcuts: '在 Mac 上，Glide 的 ⌃⌥ 快捷键不会与 macOS 冲突。',
      runAsAdmin: '仅限 Windows：以管理员身份重新启动 Glide。',
      topBar: "在 Mac 上，顶部栏推出之前由菜单栏显示正在使用的工作区。",
    },
  },

  privacy: {
    title: '隐私政策 | Glide',
    description: 'Glide 和本网站如何处理你的数据：Glide 不收集任何数据。',
    heading: '隐私政策',
    updated: '最后更新于 {date}',
    intro:
      'Glide 不会收集、存储或分享任何个人数据。你的布局、快捷键和设置都保存在你的电脑上。',
    responsible: {
      title: '责任主体',
      bodyHtml:
        'Glide 是由 <a href="{maintainerUrl}">{maintainer}</a> 以 {brand} 名义开发的开源软件。如有任何隐私方面的问题，请在 <a href="{macIssues}">GitHub</a> 上提交 issue。',
    },
    apps: {
      title: 'Glide App',
      stores: {
        title: '它们存储什么',
        bodyHtml:
          '你的设置、快捷键、App 规则和窗口布局只保存在你的电脑上：Mac 版 Glide 保存在 macOS 的偏好设置中，Windows 版保存在 <span class="path">{appData}</span> 中。Windows 版 Glide 还会在 <span class="path">{localAppData}</span> 中保存一份日志，该日志只保留在你的电脑上。',
      },
      updates: {
        title: '更新检查',
        bodyHtml:
          '为保持自身为最新版本，Glide 大约每天向 GitHub 查询一次是否有新版本，并在你安装时从 GitHub 下载。该请求包含 Glide 的版本号，并且与任何请求一样会带有你的 IP 地址，除此之外不会发送任何其他内容，我们也不会收到这些信息。GitHub 会按照<a href="{githubPrivacy}">《GitHub 通用隐私声明》</a>处理该请求。你可以在 Glide 的“设置”中的“更新”下关闭此检查。',
      },
      doesNot: {
        title: '这些 App 不会做什么',
        items: [
          '它们不会收集个人数据、使用数据或标识符。',
          '它们不包含任何形式的数据分析、广告或跟踪。',
          '它们不会读取你窗口中的内容或你输入的内容。Glide 只监听自己的快捷键。',
        ],
      },
      permissions: {
        title: 'Mac 上的权限',
        body: 'Glide 需要辅助功能权限，以读取窗口位置，并移动窗口、调整窗口大小和让窗口获得焦点。屏幕录制权限是可选的，仅用于在概览中绘制窗口预览；这些图像不会离开你的 Mac。',
      },
    },
    topBar: {
      title: "Windows 上的顶部栏",
      bodyHtml:
        "栏中的项目只显示你打开的内容。Claude 用量会读取你电脑上 Claude Code 的登录信息，并只发送给 Anthropic，用来查询你套餐的用量，该请求受 Anthropic 自己的隐私政策约束；Glide 从不续期该登录，而提供今天 token 数的 Claude Code 日志始终留在你的电脑上。你粘贴的日历链接会从其自身地址获取。其他一切（Windows 中账户的日历、正在播放的内容、蓝牙、麦克风和摄像头、CPU 等）都从 Windows 读取，并留在你的电脑上。",
    },
    website: {
      title: '本网站',
      bodyHtml:
        '本网站不使用 Cookie、数据分析或跟踪器，其字体也由网站自身提供。网站托管在 GitHub Pages 上，下载按钮会通过你的浏览器向 GitHub 请求最新版本。GitHub 可能会出于安全考虑并为了提供网站服务，在服务器日志中处理你的 IP 地址，详见<a href="{githubPrivacy}">《GitHub 通用隐私声明》</a>。',
    },
    rights: {
      title: '你的权利',
      bodyHtml:
        '根据 GDPR，你可以要求访问、更正或删除我们持有的关于你的个人数据；由于 Glide 不会向我们发送任何数据，我们通常不持有任何数据。你也可以向西班牙数据保护机构 <a href="{aepd}">Agencia Española de Protección de Datos</a> 投诉。',
    },
  },
};
