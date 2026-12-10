// Japanese copy. See en.ts for how the strings, `Html` keys and {tokens} work.

import type { Messages } from './en';

export const ja: Messages = {
  site: {
    skip: 'コンテンツへスキップ',
  },
  header: {
    mainNav: 'メイン',
    sections: {
      glide: "Glide",
      new: "トップバー",
      tiling: "タイル",
      keys: "ショートカット",
      download: "ダウンロード",
      platforms: "MacとWindows",
    },
    jump: "1〜6キーでここへ移動",
    darkTheme: "ダークテーマ",
    source: 'ソース',
    // Label of the language picker; the language names themselves are never translated.
    language: '言語',
  },
  footer: {
    madeBy: 'Quackbyteのアプリ',
    license: 'オープンソース、MITライセンス',
    privacy: 'プライバシーポリシー',
  },

  home: {
    title: 'Glide：MacとWindows向けのスクロール式・タイル型ウィンドウマネージャー',
    description:
      'Glideは、ウィンドウを果てしなく続く横長のストリップ上に列として並べ、キーボードですべるように移動できるようにします。すべてを1つの画面にタイル表示することもできます。無料のオープンソースです。',
    hero: {
      title: 'ウィンドウを、一列に。Glide。',
      lede: 'Glideは、すべてのウィンドウを果てしなく続く横長のストリップ上の列に並べ、キーボードやトラックパッドで行き来できるようにします。ワークスペースをタイル表示にして、すべてのウィンドウを画面に収めることもできます。MacとWindowsに対応。',
      download: '無料でダウンロード',
      meta: 'オープンソース、MITライセンス。スクロールはniriやPaperWM、らせん状のタイル表示はdwindleレイアウトのスタイルです。',
      badge: "Windowsに新登場：モニターごとのバー",
    },
    how: {
      title: '仕組み',
      steps: [
        {
          title: 'ウィンドウごとに1列',
          body: '新しいウィンドウは、使っているウィンドウの右側に開きます。列は画面の高さいっぱいに広がり、幅は⅓、½、⅔、全幅から選べます。',
        },
        {
          title: 'ストリップをすべるように移動',
          body: '矢印キーで列から列へ移動すると、ストリップは、フォーカスのある列が見えるぶんだけスクロールします。',
        },
        {
          title: 'ドラッグせずに整理',
          body: 'Shiftを加えると、ウィンドウを持ったまま移動できます。ウィンドウを1つの列にスタックしたり、タブにしたり、別のワークスペースに送ったりできます。',
        },
      ],
    },
    tiling: {
      title: "または、すべてを1つの画面にタイル表示",
      lede: "すべてのウィンドウを見渡したいときは、どのワークスペースでもタイル レイアウトに切り替えれば、Glideがすべてを画面に収めます。スクロールは不要です。元に戻しても、ウィンドウの順序はそのままです。",
      points: [
        {
          title: "自動で並ぶらせん",
          bodyHtml:
            "1つのウィンドウは画面いっぱいに、2つなら半分ずつ。3つ目からは最後のタイルがさらに分割され、上下、次に左右と交互に分かれます。ツリーを管理する必要はありません。",
        },
        {
          title: "2列、または3列",
          bodyHtml:
            "<kbd>{macTiledColumns}</kbd> または <kbd>{winTiledColumns}</kbd> で2列と3列を切り替えます。ウルトラワイド ディスプレイでは、Glideが自動で3列を選びます。",
        },
        {
          title: "方向で移動",
          bodyHtml:
            "矢印キーでその方向のタイルにフォーカスし、Shiftを加えると入れ替えます。分割を⅓、½、⅔に変えたり、タイルを画面いっぱいにズームしたり、ウィンドウをタブにまとめたりできます。",
        },
        {
          title: "ワークスペースごとのレイアウト",
          bodyHtml:
            "各ディスプレイの各ワークスペースが、再起動後も自分のレイアウトを保ちます。あるワークスペースではエディタとターミナルをタイル表示に、次のワークスペースではブラウザをスクロール ストリップに。",
        },
      ],
    },
    fresh: {
      eyebrow: "Windowsに新登場",
      title: "モニターごとにバーを",
      lede: "Glide for Windowsに専用のトップバーが加わりました。左に今いる場所、中央に前面のアプリ、右には見ておきたいものを。どの項目もポインターを重ねると詳細が出ます。",
      setupHtml: "「設定 › トップバー」か <kbd>{winBar}</kbd> でオンにできます。表示する項目とその順番、バーの位置・サイズ・色、どのモニターに表示するかを選べます。ウィンドウはバーの横にタイル配置され、全画面のアプリには道を譲ります。",
      mac: "Glide for Macにも登場予定",
      callouts: [
        {
          title: "今いる場所",
          body: "ワークスペース、画面上の列が光る列のマップ、ウィンドウのアイコン、レイアウト。クリックするとそこへ移動します。",
        },
        {
          title: "前面のアプリ",
          body: "Windowsが表示する名前で：「Windows Terminal Host」ではなく「ターミナル」。",
        },
        {
          title: "選んだもの",
          body: "再生中の曲、Claudeの使用量、CPU、メモリ、GPU、ディスク、ネットワーク、Bluetooth、音量、バッテリー、マイクとカメラ、次の予定、時計。",
        },
      ],
      items: [
        {
          title: "Claudeの利用上限",
          bodyHtml: "PCでClaude Codeにサインインしていれば、2本の小さなバーが5時間と週の上限の使用量を示します。ポインターを重ねるとそれぞれのリセット時刻と今日のトークン数がわかります。",
        },
        {
          title: "次の会議",
          bodyHtml: "Windowsに追加したアカウントや貼り付けたカレンダーリンクから、進行中または次の予定と開始までの時間を表示。クリックで参加できます。時計のカードには月のカレンダーも。",
        },
        {
          title: "マイク、カメラ、Bluetooth",
          bodyHtml: "アプリがマイクやカメラを使っている間はアンバーのアイコンが表示され、どのアプリかもわかります。Bluetoothデバイスはバッテリー残量を表示し、少なくなるとアンバーになります。",
        },
        {
          title: "忙しいアプリは？",
          bodyHtml: "CPUやメモリにポインターを重ねると、負荷の高いアプリがバーで表示されます。数値をクリックするとタスクマネージャー、設定、カレンダーが開きます。",
        },
        {
          title: "終了せずにリセット",
          bodyHtml: "<kbd>{winReset}</kbd> か、通知領域のメニューの「Glideをリセット」で、すべてのウィンドウを元の位置に戻し、ショートカットを再起動します。何かおかしいときに。",
        },
        {
          title: "設定を検索",
          bodyHtml: "設定の検索ボックスは、Glideの8つの言語のどれでも、どのページの設定も見つけます。",
        },
      ],
    },
    keyboard: {
      title: 'キーボードのために',
      points: [
        {
          title: 'すべての操作を同じキーから',
          bodyHtml: 'すべての操作は、Macでは<kbd>{macMod}</kbd>、Windowsでは<kbd>{winKey}</kbd>から始まります。ショートカットはすべて変更できます。',
        },
        {
          title: '9つのワークスペースとオーバービュー',
          bodyHtml:
            'ワークスペースはそれぞれが独立したストリップです。<kbd>{macOverview}</kbd>または<kbd>{winOverview}</kbd>ですべてを表示でき、入力してウィンドウを探せます。',
        },
        {
          title: 'ウィンドウを見失いません',
          bodyHtml: 'Glideをオフにするか終了すると、すべてのウィンドウが画面に戻ります。Glideが異常終了した場合も、監視機能が同じように戻します。',
        },
      ],
      sheet: {
        caption: "既定のショートカット。設定でどれでも変更できます。",
        action: "操作",
        notYet: "未対応",
        actions: {
          focus: "左右の列にフォーカス",
          move: "列を移動",
          workspace: "ワークスペース1〜9へ",
          send: "ウィンドウをワークスペースへ送る",
          width: "幅を切り替え：⅓、½、⅔",
          tiled: "スクロールとタイルを切り替え",
          zoom: "全幅、タイルでは全画面",
          overview: "全ワークスペースのオーバービュー",
          bar: "トップバーの表示／非表示",
          cheat: "全ショートカットを1ページに",
        },
      },
    },
    downloadTitle: 'ダウンロード',
    platformsTitle: 'MacとWindows',
    open: {
      title: 'オープンソース',
      points: [
        {
          title: '読んで、変えられます',
          bodyHtml:
            'Glideは無料で、MITライセンスです。コードはGitHubで公開しています：<a href="{mac}">Mac</a>（Swift）と<a href="{windows}">Windows</a>（C#）。',
        },
        {
          title: '不具合はお知らせください',
          bodyHtml:
            'お使いのプラットフォームのリポジトリでissueを作成してください：<a href="{macIssues}">Mac</a>または<a href="{windowsIssues}">Windows</a>。',
        },
        {
          title: "アカウントも追跡もなし",
          bodyHtml:
            "GlideはGitHubに新しいバージョンがあるかを尋ねるだけ。オンにしたトップバーの項目は、Claudeの使用量ならAnthropicというように、それぞれのサービスとだけ通信します。私たちには何も届きません。<a href=\"{privacy}\">プライバシーポリシー</a>",
        },
      ],
    },
  },

  strip: {
    label: "Glideのデスクトップ：横長のストリップに並ぶウィンドウの列。左右の矢印キーでフォーカスを移動し、Shiftを加えるとウィンドウを動かせます。",
    swipe: 'または3本指でスワイプ',
    tryHtml: "ここで試せます：<kbd>←</kbd> <kbd>→</kbd> で移動、<kbd>Shift</kbd> を加えるとウィンドウも一緒に。",
    prev: "左のウィンドウにフォーカス",
    next: "右のウィンドウにフォーカス",
    apps: {
      terminal: "ターミナル",
      editor: "エディター",
      notes: "メモ",
      music: "ミュージック",
      browser: "ブラウザー",
      chat: "チャット",
      mail: "メール",
    },
  },

  tiled: {
    label: "らせん状に自動で並ぶウィンドウ：新しいウィンドウが最後のタイルを2つに分割します",
    toggle: "スクロール ⇄ タイル",
    columns: "2列または3列",
  },

  bar: {
    label: "Glideのトップバー：ワークスペース、列のマップ、前面のアプリ、再生中の曲、Claudeの使用量、CPU、メモリ、ネットワーク、使用中のマイク、Bluetooth、次の予定、時計",
    playing: "雨の日のピアノ",
    event: "デザインレビュー",
    eventIn: "12分後",
    laterToday: "今日このあと",
    openCalendar: "クリックでカレンダーを開きます。",
    claudePlan: "Claude Maxプラン",
    fiveHour: "5時間の上限",
    weekly: "週の上限",
    used5h: "42% 使用",
    usedWeek: "18% 使用",
    resets5h: "2時間 10分後にリセット · 12:00",
    resetsWeek: "3日 23時間後にリセット · 月 9:00",
    todayInClaude: "今日のClaude Code",
    tokensInOut: "入力 1.2M トークン、出力 310k",
    sessions: "6 セッション",
    busiest: "使用量が多いアプリ:",
    openTaskManager: "クリックするとタスク マネージャーが開きます。",
    micInUse: "ブラウザーがマイクを使用中",
    headphones: "ヘッドホン",
    openBluetooth: "クリックでBluetoothの設定を開きます。",
    today: "今日",
    tomorrow: "明日",
    todayEvents: ["デザインレビュー", "チームランチ"],
    tomorrowEvents: ["リリース計画"],
  },

  downloads: {
    macNote: 'macOS 27以降、Apple silicon。Appleによる署名と公証済み。',
    macButton: 'Mac版をダウンロード',
    windowsNote: 'Windows 11、x64またはArm。管理者権限なしでインストールできます。',
    windowsWarning:
      'まだコード署名されていないため、初回はWindows SmartScreenが警告を表示することがあります。その場合は、「詳細情報」›「実行」を選択してください。',
    windowsX64: 'ダウンロード（x64）',
    windowsArm: 'ダウンロード（Arm）',
    source: 'ソースコード',
    releasesHtml:
      'どちらも自動的に最新の状態に保たれます。リリースノートとチェックサムを含む全リリースは、GitHubで公開しています：<a href="{macReleases}">Mac</a>、<a href="{windowsReleases}">Windows</a>。',
  },

  parity: {
    caption:
      'Mac版GlideとWindows版Glideは、同じエンジンと同じショートカット（Macでは{macMod}、Windowsでは{winKey}）を共有しています。ここでは、それぞれの現在の対応状況を示します。',
    feature: '機能',
    onlyDiff: "違いだけ表示",
    status: {
      yes: '対応',
      partial: '一部対応',
      planned: '予定',
      na: '不要',
    },
  },

  features: {
    groups: {
      tiling: 'タイル表示',
      workspaces: 'ワークスペースとモニター',
      input: '入力',
      appearance: '外観',
      behavior: '動作',
      topBar: "トップバー",
    },
    names: {
      columns: '果てしなく続く横長のストリップ上の列',
      stacks: 'スタック：1つの列に複数のウィンドウ',
      tabs: 'タブ付きの列',
      widths: '幅のプリセット、全幅、中央配置',
      tiledLayout: "らせん状のタイル レイアウトとスクロール ストリップ、ワークスペースごと",
      tiledColumns: "タイル レイアウトは2列または3列、ウルトラワイドでは3列",
      tiledMoves: "タイル：方向でフォーカスと入れ替え、分割の変更、タイルのズーム",
      resize: '端をドラッグして列の幅を変更',
      floating: 'フローティングウィンドウ',
      slideAnimation: 'スライドアニメーション',
      dragWindow: 'ウィンドウをドラッグしてスタック、タブ、別のモニターへ',
      nineWorkspaces: '9つのワークスペース',
      everyMonitor: 'すべてのモニターでタイル表示、ワークスペースもモニターごと',
      workspacesInUse: '使用中のワークスペースをメニューバーや通知領域に表示',
      workspaceNumbers: '切り替え時にワークスペース番号を画面に表示',
      overview: 'すべてのワークスペースのオーバービュー、入力で絞り込み',
      livePreviews: 'オーバービューでウィンドウのライブプレビュー',
      shortcuts: 'すべての操作にショートカット、すべて再割り当て可能',
      cheatSheet: "全ショートカットを1ページに表示",
      clashWarnings: 'ショートカットの競合を警告',
      swipe: '3本指のスワイプでストリップを移動',
      mouseWheel: 'マウスホイールでストリップを移動',
      systemShortcuts: 'システムのウィンドウ用ショートカットを置き換える',
      gap: 'ウィンドウの間隔',
      focusRingColor: '好きな色のフォーカスリング',
      focusRingThickness: 'フォーカスリングの太さ',
      dimUnfocused: 'フォーカスのないウィンドウを暗くする',
      appRules: 'アプリごとのルール：フローティング、タイル表示、幅、ワークスペース',
      reopenApps: 'アプリを前回の場所で再び開く',
      restoreWindows: 'タイル表示の停止時やGlideの終了時にウィンドウを元に戻す',
      watchdog: '異常終了時にウィンドウを元に戻す監視機能',
      startAtLogin: 'ログイン時に開く',
      autoUpdates: '自動アップデート',
      runAsAdmin: '管理者として実行中のアプリを管理',
      resetGlide: "終了せずにGlideをリセット",
      settingsSearch: "設定を検索",
      reportProblem: "問題を報告（添付用のログを用意）",
      languages: "8つの言語に対応、新機能の紹介も",
      topBar: "モニターごとのバー：ワークスペース、列のマップ、前面のアプリ",
      barStats: "CPU、メモリ、GPU、ディスク、ネットワーク、音量、バッテリー、負荷の高いアプリ",
      barMedia: "再生中の曲、クリックで一時停止",
      barClaude: "Claudeプランの上限と今日の使用量",
      barDevices: "使用中のマイクとカメラ、Bluetoothデバイスとバッテリー",
      barCalendar: "次の予定と、時計の下の月カレンダー",
    },
    notes: {
      tiledLayout:
        'Windowsでは Win+Ctrl+T、Macでは ⌃⌥T でワークスペースを切り替えます。タイル レイアウトでは、すべてのウィンドウがらせん状に画面に収まり、スクロールは不要です。レイアウトはワークスペースごとに保たれ、「設定 › 全般 › レイアウト」で新しいワークスペースの開始時のレイアウトを選べます。',
      workspacesInUse:
        'Windowsでは、通知領域のアイコンに9つのワークスペースを3×3のグリッドで表示し、使用中のものが点灯します。Mac版Glideでは、メニューバーに番号を表示します。',
      livePreviews: 'Macでは画面収録の許可が必要です。許可がない場合は、アプリのアイコンを表示します。',
      systemShortcuts: 'Macでは、Glideの⌃⌥ショートカットはmacOSと競合しません。',
      runAsAdmin: 'Windowsのみ：Glideを管理者として再起動してください。',
      topBar: "Macでは、バーが届くまでメニューバーに使用中のワークスペースを表示します。",
    },
  },

  privacy: {
    title: 'プライバシーポリシー | Glide',
    description: 'GlideとこのWebサイトによるデータの取り扱いについて：Glideはデータを一切収集しません。',
    heading: 'プライバシーポリシー',
    updated: '最終更新日：{date}',
    intro:
      'Glideは、個人データを収集、保存、共有することはありません。レイアウト、ショートカット、設定は、お使いのコンピューター上にとどまります。',
    responsible: {
      title: '責任者',
      bodyHtml:
        'Glideは、<a href="{maintainerUrl}">{maintainer}</a>が{brand}として開発したオープンソースソフトウェアです。プライバシーに関するご質問は、<a href="{macIssues}">GitHub</a>でissueを作成してください。',
    },
    apps: {
      title: 'Glideアプリ',
      stores: {
        title: '保存するデータ',
        bodyHtml:
          '設定、ショートカット、アプリのルール、ウィンドウのレイアウトは、お使いのコンピューター上にのみ保存されます。Mac版ではGlideのmacOS環境設定に、Windows版では<span class="path">{appData}</span>に保存されます。Windows版Glideは<span class="path">{localAppData}</span>にもログを保存しますが、これはお使いのPC上にとどまります。',
      },
      updates: {
        title: '更新の確認',
        bodyHtml:
          'Glideは最新の状態を保つため、1日に1回程度、新しいリリースがあるかどうかをGitHubに問い合わせ、インストール時にGitHubからダウンロードします。このリクエストには、Glideのバージョンと、通常のリクエストと同様にIPアドレスが含まれ、それ以外は送信されません。また、私たちがこれを受け取ることはありません。GitHubは、<a href="{githubPrivacy}">GitHub一般プライバシーに関する声明</a>に従ってこれを取り扱います。更新の確認は、Glideの設定の「アップデート」からオフにできます。',
      },
      doesNot: {
        title: 'アプリが行わないこと',
        items: [
          '個人データ、使用状況データ、識別子を収集しません。',
          '解析、広告、あらゆる種類のトラッキングを含みません。',
          'ウィンドウの内容や入力内容を読み取りません。Glideが監視するのは、自身のショートカットだけです。',
        ],
      },
      permissions: {
        title: 'Macでの許可',
        body: 'Glideは、ウィンドウの位置の取得と、ウィンドウの移動、サイズ変更、フォーカスのために、アクセシビリティの許可を必要とします。画面収録の許可は任意で、オーバービューのウィンドウプレビューを描画するためだけに使われます。画像がMacの外に出ることはありません。',
      },
    },
    topBar: {
      title: "Windowsのトップバー",
      bodyHtml:
        "バーの項目は、オンにしたものしか表示しません。Claudeの使用量は、PC上のClaude Codeのサインイン情報を読み取り、プランの使用量を問い合わせるためにAnthropicにだけ送ります。この通信はAnthropicのプライバシーポリシーに従って扱われます。Glideがサインインを更新することはなく、今日のトークン数の元になるClaude Codeのログは PCから出ません。貼り付けたカレンダーリンクは、そのアドレスから取得されます。それ以外（Windowsのアカウントのカレンダー、再生中の曲、Bluetooth、マイクとカメラ、CPUなど）はWindowsから読み取られ、PCから出ません。",
    },
    website: {
      title: 'このWebサイト',
      bodyHtml:
        'このWebサイトは、Cookie、解析、トラッカーを使用しておらず、フォントもサイトと同じ場所から配信しています。サイトはGitHub Pagesでホストされており、ダウンロードボタンは、ブラウザーからGitHubに最新リリースを問い合わせます。GitHubは、セキュリティとサイトの配信のために、サーバーログでIPアドレスを処理することがあります。詳しくは<a href="{githubPrivacy}">GitHub一般プライバシーに関する声明</a>をご覧ください。',
    },
    rights: {
      title: 'お客様の権利',
      bodyHtml:
        'GDPRに基づき、私たちが保有するお客様の個人データについて、開示、訂正、削除を求めることができます。Glideは個人データを一切送信しないため、通常、私たちは何も保有していません。また、スペインのデータ保護機関である<a href="{aepd}">Agencia Española de Protección de Datos</a>に苦情を申し立てることもできます。',
    },
  },
};
