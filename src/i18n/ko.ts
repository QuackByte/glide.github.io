// Korean copy. See en.ts for how the strings, `Html` keys and {tokens} work.

import type { FeatureId, GroupId, NotedFeatureId, Status } from '../data/features';
import type { Messages } from './en';

export const ko: Messages = {
  site: {
    skip: '본문으로 건너뛰기',
  },
  header: {
    mainNav: '메인',
    sections: {
      glide: "Glide",
      new: "상단 바",
      tiling: "타일",
      keys: "단축키",
      download: "다운로드",
      platforms: "Mac과 Windows",
    },
    jump: "1~6을 눌러 여기로 이동",
    darkTheme: "다크 테마",
    source: '소스',
    language: '언어',
  },
  footer: {
    madeBy: 'Quackbyte의 앱입니다.',
    license: '오픈 소스, MIT 라이선스',
    privacy: '개인정보 처리방침',
  },

  home: {
    title: 'Glide: Mac과 Windows를 위한 스크롤형·타일형 창 관리자',
    description:
      'Glide는 창을 끝없이 이어진 가로 스트립 위에 열로 배치하고, 키보드로 그 사이를 미끄러지듯 이동하게 해 주고, 원한다면 한 화면에 모두 타일로 배치합니다. 무료 오픈 소스입니다.',
    hero: {
      title: '창을 한 줄로. Glide.',
      lede: 'Glide는 모든 창을 끝없이 이어진 가로 스트립의 열에 놓고, 키보드나 트랙패드로 창 사이를 이동하게 해 줍니다. 워크스페이스를 타일로 바꿔 모든 창을 한 화면에 담을 수도 있습니다. Mac과 Windows에서 사용할 수 있습니다.',
      download: '무료 다운로드',
      meta: '오픈 소스, MIT 라이선스. 스크롤은 niri와 PaperWM, 나선형 타일은 dwindle 레이아웃 스타일.',
      badge: "Windows 신기능: 모니터마다 바 하나",
    },
    how: {
      title: '작동 방식',
      steps: [
        {
          title: '모든 창이 하나의 열',
          body: '새 창은 지금 사용 중인 창의 오른쪽에 열립니다. 열은 화면 높이를 가득 채우며 너비는 ⅓, ½, ⅔ 또는 전체 중에서 정할 수 있습니다.',
        },
        {
          title: '스트립을 따라 이동',
          body: '방향키로 열에서 열로 이동하면, 포커스가 있는 열이 보일 만큼만 스트립이 스크롤됩니다.',
        },
        {
          title: '드래그 없이 정리',
          body: 'Shift를 함께 누르면 창도 같이 이동합니다. 한 열에 창을 쌓거나, 탭으로 바꾸거나, 다른 워크스페이스로 보낼 수 있습니다.',
        },
      ],
    },
    tiling: {
      title: "또는 한 화면에 모두 타일로",
      lede: "모든 창을 한눈에 보고 싶다면 아무 워크스페이스나 타일 레이아웃으로 바꾸세요. Glide가 모든 창을 화면에 맞춰 주므로 스크롤할 필요가 없습니다. 되돌려도 창 순서는 그대로입니다.",
      points: [
        {
          title: "스스로 정렬되는 나선",
          bodyHtml:
            "창 하나는 화면을 가득 채우고, 둘은 화면을 나눠 씁니다. 세 번째부터는 마지막 타일이 다시 나뉘며, 위아래와 좌우가 번갈아 갈라집니다. 관리할 트리가 없습니다.",
        },
        {
          title: "2열 또는 3열",
          bodyHtml:
            "<kbd>{macTiledColumns}</kbd> 또는 <kbd>{winTiledColumns}</kbd>로 2열과 3열을 전환합니다. 울트라와이드 디스플레이에서는 Glide가 3열을 골라 줍니다.",
        },
        {
          title: "방향으로 이동",
          bodyHtml:
            "화살표 키로 그 방향의 타일에 포커스를 옮기고, Shift를 더하면 자리를 바꿉니다. 분할을 ⅓, ½, ⅔로 조절하고, 타일을 화면 가득 확대하고, 창을 탭으로 묶을 수 있습니다.",
        },
        {
          title: "워크스페이스마다 레이아웃",
          bodyHtml:
            "각 디스플레이의 각 워크스페이스가 재시작 후에도 자신의 레이아웃을 유지합니다. 한 곳에는 편집기와 터미널을 타일로, 다음 곳에는 브라우저를 스크롤 스트립으로.",
        },
      ],
    },
    fresh: {
      eyebrow: "Windows 신기능",
      title: "모니터마다 바 하나",
      lede: "이제 Glide for Windows에 자체 상단 바가 있습니다. 왼쪽에는 지금 있는 곳, 가운데에는 앞에 있는 앱, 오른쪽에는 계속 지켜보고 싶은 것을 둡니다. 항목 위에 포인터를 올리면 더 많은 정보가 나옵니다.",
      setupHtml: "설정 › 상단 바에서 켜거나 <kbd>{winBar}</kbd>를 누르세요. 표시할 항목과 순서, 바의 위치·크기·색상, 바를 표시할 모니터를 고를 수 있습니다. 창은 바 옆에 타일로 배치되고, 전체 화면 앱이 나오면 바가 비켜 줍니다.",
      mac: "Glide for Mac에도 찾아옵니다",
      callouts: [
        {
          title: "지금 있는 곳",
          body: "워크스페이스, 화면에 보이는 열이 밝게 표시되는 열 지도, 창 아이콘, 레이아웃. 아무거나 클릭하면 그곳으로 이동합니다.",
        },
        {
          title: "앞에 있는 앱",
          body: "Windows가 보여 주는 이름으로: “Windows Terminal Host”가 아니라 “터미널”.",
        },
        {
          title: "직접 고르는 항목",
          body: "재생 중인 음악, Claude 사용량, CPU, 메모리, GPU, 디스크, 네트워크, Bluetooth, 볼륨, 배터리, 마이크와 카메라, 다음 일정, 시계.",
        },
      ],
      items: [
        {
          title: "Claude 사용 한도",
          bodyHtml: "PC에서 Claude Code에 로그인되어 있으면 작은 막대 두 개가 5시간 한도와 주간 한도를 얼마나 썼는지 보여 줍니다. 포인터를 올리면 각 한도가 언제 초기화되는지와 오늘의 토큰 수가 나옵니다.",
        },
        {
          title: "다음 회의",
          bodyHtml: "Windows에 추가한 계정이나 붙여 넣은 캘린더 링크에서 진행 중이거나 다가오는 일정과 시작까지 남은 시간을 보여 줍니다. 클릭하면 참여합니다. 시계 카드에는 한 달 달력이 나옵니다.",
        },
        {
          title: "마이크, 카메라, Bluetooth",
          bodyHtml: "앱이 마이크나 카메라를 쓰는 동안 호박색 아이콘이 나타나고 어떤 앱인지 알려 줍니다. Bluetooth 기기는 배터리를 표시하고, 배터리가 부족하면 호박색으로 바뀝니다.",
        },
        {
          title: "바쁜 앱 찾기",
          bodyHtml: "CPU나 메모리 위에 포인터를 올리면 가장 많이 쓰는 앱을 막대로 보여 줍니다. 수치를 클릭하면 작업 관리자, 설정, 캘린더가 열립니다.",
        },
        {
          title: "종료하지 않고 재설정",
          bodyHtml: "<kbd>{winReset}</kbd>를 누르거나 알림 영역 메뉴에서 Glide 재설정을 고르면 모든 창을 제자리로 돌려놓고 단축키를 다시 시작합니다. 뭔가 잘못됐을 때 쓰세요.",
        },
        {
          title: "설정 검색",
          bodyHtml: "설정의 검색 상자는 Glide의 여덟 가지 언어 모두에서 어느 페이지의 설정이든 찾아 줍니다.",
        },
      ],
    },
    keyboard: {
      title: '키보드를 위해 만들었습니다',
      points: [
        {
          title: '모든 것을 하나의 조합키로',
          bodyHtml: 'Mac에서는 <kbd>{macMod}</kbd>, Windows에서는 <kbd>{winKey}</kbd>로 모든 동작이 시작됩니다. 모든 단축키를 변경할 수 있습니다.',
        },
        {
          title: '워크스페이스 아홉 개와 개요',
          bodyHtml:
            '각 워크스페이스는 저마다의 스트립입니다. <kbd>{macOverview}</kbd> 또는 <kbd>{winOverview}</kbd>로 모두 한눈에 보고, 입력하여 창을 찾을 수 있습니다.',
        },
        {
          title: '창을 잃어버릴 일 없음',
          bodyHtml: 'Glide를 끄거나 종료하면 모든 창이 화면으로 돌아옵니다. Glide가 비정상 종료되어도 감시 프로그램이 똑같이 처리합니다.',
        },
      ],
      sheet: {
        caption: "기본 단축키입니다. 설정에서 무엇이든 바꿀 수 있습니다.",
        action: "동작",
        notYet: "아직 없음",
        actions: {
          focus: "양옆 열에 포커스",
          move: "열 이동",
          workspace: "워크스페이스 1~9로 이동",
          send: "창을 워크스페이스로 보내기",
          width: "너비 전환: ⅓, ½, ⅔",
          tiled: "스크롤과 타일 전환",
          zoom: "전체 너비, 타일에서는 전체 화면",
          overview: "모든 워크스페이스 개요",
          bar: "상단 바 보이기/숨기기",
          cheat: "모든 단축키를 한 페이지에",
        },
      },
    },
    downloadTitle: '다운로드',
    platformsTitle: 'Mac과 Windows',
    open: {
      title: '오픈 소스',
      points: [
        {
          title: '직접 읽고, 직접 고치세요',
          bodyHtml:
            'Glide는 무료이며 MIT 라이선스로 배포됩니다. 코드는 GitHub에 있습니다: <a href="{mac}">Mac</a>(Swift), <a href="{windows}">Windows</a>(C#).',
        },
        {
          title: '문제가 생기면 알려 주세요',
          bodyHtml:
            '사용하는 플랫폼의 저장소에 이슈를 등록해 주세요: <a href="{macIssues}">Mac</a> 또는 <a href="{windowsIssues}">Windows</a>.',
        },
        {
          title: "계정도 추적도 없음",
          bodyHtml:
            "Glide는 GitHub에 새 버전이 있는지만 묻고, 켜 둔 상단 바 항목은 Claude 사용량이라면 Anthropic처럼 각자의 서비스하고만 통신합니다. 저희에게는 아무것도 오지 않습니다. <a href=\"{privacy}\">개인정보 처리방침</a>",
        },
      ],
    },
  },

  strip: {
    label: "Glide가 있는 데스크톱: 가로 스트립 위에 늘어선 창의 열. 왼쪽·오른쪽 화살표 키로 포커스를 옮기고, Shift를 함께 누르면 창을 옮깁니다.",
    swipe: '또는 세 손가락으로 쓸어넘기기',
    tryHtml: "여기서 해 보세요: <kbd>←</kbd> <kbd>→</kbd>로 이동하고, <kbd>Shift</kbd>를 더하면 창도 함께 옮겨집니다.",
    prev: "왼쪽 창에 포커스",
    next: "오른쪽 창에 포커스",
    apps: {
      terminal: "터미널",
      editor: "편집기",
      notes: "메모",
      music: "음악",
      browser: "브라우저",
      chat: "채팅",
      mail: "메일",
    },
  },

  tiled: {
    label: "나선형으로 스스로 배치되는 창: 새 창이 마지막 타일을 둘로 나눕니다",
    toggle: "스크롤 ⇄ 타일",
    columns: "2열 또는 3열",
  },

  bar: {
    label: "Glide의 상단 바: 워크스페이스, 열 지도, 앞에 있는 앱, 재생 중인 음악, Claude 사용량, CPU, 메모리, 네트워크, 사용 중인 마이크, Bluetooth, 다음 일정, 시계",
    playing: "비 오는 날의 피아노",
    event: "디자인 리뷰",
    eventIn: "12분 후",
    laterToday: "오늘 이후 일정",
    openCalendar: "클릭하면 캘린더를 엽니다.",
    claudePlan: "Claude Max 요금제",
    fiveHour: "5시간 한도",
    weekly: "주간 한도",
    used5h: "42% 사용",
    usedWeek: "18% 사용",
    resets5h: "2시간 10분 후 초기화 · 12:00",
    resetsWeek: "3일 23시간 후 초기화 · 월 9:00",
    todayInClaude: "오늘의 Claude Code",
    tokensInOut: "입력 토큰 1.2M, 출력 310k",
    sessions: "세션 6개",
    busiest: "가장 많이 사용하는 앱:",
    openTaskManager: "클릭하면 작업 관리자가 열립니다.",
    micInUse: "브라우저에서 마이크 사용 중",
    headphones: "헤드폰",
    openBluetooth: "클릭하면 Bluetooth 설정을 엽니다.",
    today: "오늘",
    tomorrow: "내일",
    todayEvents: ["디자인 리뷰", "팀 점심"],
    tomorrowEvents: ["릴리스 계획"],
  },

  downloads: {
    macNote: 'macOS 27 이상, Apple 실리콘. Apple의 서명 및 공증을 받았습니다.',
    macButton: 'Mac용 다운로드',
    windowsNote: 'Windows 11, x64 또는 Arm. 관리자 권한 없이 설치됩니다.',
    windowsWarning: '아직 코드 서명이 되어 있지 않아 처음에는 Windows SmartScreen이 경고할 수 있습니다. 추가 정보 › 실행을 선택하세요.',
    windowsX64: '다운로드(x64)',
    windowsArm: '다운로드(Arm)',
    source: '소스 코드',
    releasesHtml:
      '둘 다 스스로 최신 상태를 유지합니다. 릴리스 노트와 체크섬이 포함된 모든 릴리스는 GitHub에서 확인할 수 있습니다: <a href="{macReleases}">Mac</a>, <a href="{windowsReleases}">Windows</a>.',
  },

  parity: {
    caption:
      'Mac용 Glide와 Windows용 Glide는 같은 엔진과 같은 단축키를 사용합니다(Mac은 {macMod}, Windows는 {winKey}). 현재 각 버전이 지원하는 기능은 다음과 같습니다.',
    feature: '기능',
    onlyDiff: "다른 점만 보기",
    status: {
      yes: '지원',
      partial: '일부 지원',
      planned: '예정',
      na: '필요 없음',
    } satisfies Record<Status, string>,
  },

  features: {
    groups: {
      tiling: '타일링',
      workspaces: '워크스페이스 및 모니터',
      input: '입력',
      appearance: '모양',
      behavior: '동작',
      topBar: "상단 바",
    } satisfies Record<GroupId, string>,
    names: {
      columns: '끝없는 가로 스트립 위의 열',
      stacks: '스택: 한 열에 여러 창',
      tabs: '탭 열',
      widths: '너비 프리셋, 전체 너비, 가운데 맞춤',
      tiledLayout: "나선형 타일 레이아웃 또는 스크롤 스트립, 워크스페이스별",
      tiledColumns: "2열 또는 3열 타일, 울트라와이드에서는 3열",
      tiledMoves: "타일: 방향으로 포커스 및 교환, 분할 조절, 타일 확대",
      resize: '가장자리를 드래그하여 열 크기 조절',
      floating: '플로팅 창',
      slideAnimation: '슬라이드 애니메이션',
      dragWindow: '창을 드래그하여 스택, 탭 또는 다른 모니터로 이동',
      nineWorkspaces: '워크스페이스 아홉 개',
      everyMonitor: '모든 모니터를 타일링하며 모니터마다 별도의 워크스페이스',
      workspacesInUse: '메뉴 막대 또는 알림 영역에 사용 중인 워크스페이스 표시',
      workspaceNumbers: '전환할 때 화면에 워크스페이스 번호 표시',
      overview: '모든 워크스페이스의 개요, 입력하여 필터링',
      livePreviews: '개요에서 실시간 창 미리보기',
      shortcuts: '모든 동작에 단축키 제공, 전부 변경 가능',
      cheatSheet: "모든 단축키를 한 페이지에 표시",
      clashWarnings: '충돌하는 단축키 경고',
      swipe: '세 손가락 쓸어넘기기로 스트립 이동',
      mouseWheel: '마우스 휠로 스트립 이동',
      systemShortcuts: '시스템의 창 단축키 대체',
      gap: '창 사이 간격',
      focusRingColor: '원하는 색상의 포커스 링',
      focusRingThickness: '포커스 링 두께',
      dimUnfocused: '포커스가 없는 창 흐리게',
      appRules: '앱별 규칙: 플로팅, 타일링, 너비, 워크스페이스',
      reopenApps: '앱이 놓아 둔 위치에서 다시 열림',
      restoreWindows: '타일링을 멈추거나 Glide를 종료하면 창을 원래대로 복원',
      watchdog: '비정상 종료 시 창을 복원하는 감시 프로그램',
      startAtLogin: '로그인 시 시작',
      autoUpdates: '자동 업데이트',
      runAsAdmin: '관리자 권한으로 실행되는 앱 관리',
      resetGlide: "종료하지 않고 Glide 재설정",
      settingsSearch: "설정 검색",
      reportProblem: "문제 보고, 첨부할 로그 준비",
      languages: "여덟 가지 언어, 새로운 기능 소개 포함",
      topBar: "모니터마다 바: 워크스페이스, 열 지도, 앞에 있는 앱",
      barStats: "CPU, 메모리, GPU, 디스크, 네트워크, 볼륨, 배터리와 가장 바쁜 앱",
      barMedia: "재생 중인 음악, 클릭해 일시 정지",
      barClaude: "Claude 요금제 한도와 오늘의 사용량",
      barDevices: "사용 중인 마이크와 카메라, Bluetooth 기기와 배터리",
      barCalendar: "다음 일정과 시계 아래의 한 달 달력",
    } satisfies Record<FeatureId, string>,
    notes: {
      tiledLayout:
        'Windows에서는 Win+Ctrl+T, Mac에서는 ⌃⌥T로 워크스페이스를 전환합니다. 타일 레이아웃에서는 모든 창이 나선형으로 화면에 들어가므로 스크롤이 필요 없습니다. 각 워크스페이스는 자신의 레이아웃을 유지하며, 설정 › 일반 › 레이아웃에서 새 워크스페이스의 시작 레이아웃을 고릅니다.',
      workspacesInUse:
        'Windows에서는 알림 영역 아이콘에 워크스페이스 아홉 개가 3×3 격자로 표시되며 사용 중인 워크스페이스에 불이 켜집니다. Mac용 Glide는 메뉴 막대에 워크스페이스 번호를 표시합니다.',
      livePreviews: 'Mac에서는 화면 기록 권한이 있을 때만 제공되며, 권한이 없으면 앱 아이콘이 표시됩니다.',
      systemShortcuts: 'Mac에서는 Glide의 ⌃⌥ 단축키가 macOS와 충돌하지 않습니다.',
      runAsAdmin: 'Windows 전용: Glide를 관리자 권한으로 다시 시작하세요.',
      topBar: "Mac에서는 바가 나올 때까지 메뉴 막대에 사용 중인 워크스페이스를 표시합니다.",
    } satisfies Record<NotedFeatureId, string>,
  },

  privacy: {
    title: '개인정보 처리방침 | Glide',
    description: 'Glide와 이 웹사이트가 데이터를 처리하는 방식: Glide는 아무것도 수집하지 않습니다.',
    heading: '개인정보 처리방침',
    updated: '최종 업데이트: {date}',
    intro:
      'Glide는 어떠한 개인 데이터도 수집, 저장 또는 공유하지 않습니다. 레이아웃, 단축키, 설정은 사용자의 컴퓨터에만 보관됩니다.',
    responsible: {
      title: '책임자',
      bodyHtml:
        'Glide는 <a href="{maintainerUrl}">{maintainer}</a>이(가) {brand}(으)로 만든 오픈 소스 소프트웨어입니다. 개인정보에 관한 문의는 <a href="{macIssues}">GitHub</a>에 이슈를 등록해 주세요.',
    },
    apps: {
      title: 'Glide 앱',
      stores: {
        title: '저장하는 정보',
        bodyHtml:
          '설정, 단축키, 앱 규칙, 창 배치는 사용자의 컴퓨터에만 저장됩니다. Mac용 Glide는 macOS의 환경설정에, Windows에서는 <span class="path">{appData}</span>에 저장됩니다. Windows용 Glide는 <span class="path">{localAppData}</span>에도 로그를 기록하며, 이 로그는 사용자의 PC에만 보관됩니다.',
      },
      updates: {
        title: '업데이트 확인',
        bodyHtml:
          'Glide는 최신 상태를 유지하기 위해 하루에 한 번 정도 GitHub에 새 릴리스가 있는지 문의하고, 설치할 때 GitHub에서 다운로드합니다. 이 요청에는 Glide의 버전과, 모든 요청에 포함되는 IP 주소만 담기며 그 밖의 정보는 전송되지 않고, 저희도 이를 받지 않습니다. GitHub는 <a href="{githubPrivacy}">GitHub 일반 개인정보 보호정책</a>에 따라 이를 처리합니다. 업데이트 확인은 Glide 설정의 업데이트에서 끌 수 있습니다.',
      },
      doesNot: {
        title: '앱이 하지 않는 일',
        items: [
          '개인 데이터, 사용 데이터, 식별자를 수집하지 않습니다.',
          '분석, 광고, 추적 기능이 어떤 형태로도 포함되어 있지 않습니다.',
          '창의 내용이나 입력하는 내용을 읽지 않습니다. Glide는 자체 단축키만 감지합니다.',
        ],
      },
      permissions: {
        title: 'Mac에서의 권한',
        body: 'Glide가 창 위치를 읽고, 창을 이동하고 크기를 조절하고 포커스를 맞추려면 손쉬운 사용 권한이 필요합니다. 화면 기록은 선택 사항이며 개요에서 창 미리보기를 그리는 데에만 사용됩니다. 이미지는 Mac 밖으로 나가지 않습니다.',
      },
    },
    topBar: {
      title: "Windows의 상단 바",
      bodyHtml:
        "바의 항목은 켠 것만 표시합니다. Claude 사용량은 PC에 있는 Claude Code의 로그인 정보를 읽어 요금제 사용량을 묻기 위해 Anthropic에만 보내며, 이 요청은 Anthropic의 개인정보 처리방침에 따라 처리됩니다. Glide는 로그인을 갱신하지 않으며, 오늘의 토큰 수를 알려 주는 Claude Code 로그는 PC에만 남습니다. 붙여 넣은 캘린더 링크는 해당 주소에서 가져옵니다. 그 밖의 모든 것(Windows 계정의 캘린더, 재생 중인 음악, Bluetooth, 마이크와 카메라, CPU 등)은 Windows에서 읽으며 PC를 떠나지 않습니다.",
    },
    website: {
      title: '이 웹사이트',
      bodyHtml:
        '이 웹사이트는 쿠키, 분석 도구, 추적기를 사용하지 않으며 글꼴도 사이트와 같은 곳에서 제공됩니다. GitHub Pages에서 호스팅되고, 다운로드 버튼은 사용자의 브라우저에서 GitHub에 최신 릴리스를 요청합니다. GitHub는 <a href="{githubPrivacy}">GitHub 일반 개인정보 보호정책</a>에 설명된 대로 보안과 사이트 제공을 위해 서버 로그에서 IP 주소를 처리할 수 있습니다.',
    },
    rights: {
      title: '사용자의 권리',
      bodyHtml:
        'GDPR에 따라 저희가 보유한 본인의 개인 데이터에 대해 열람, 정정 또는 삭제를 요청할 수 있습니다. Glide는 저희에게 아무것도 전송하지 않으므로 보유한 데이터는 일반적으로 없습니다. 스페인 개인정보 보호 당국인 <a href="{aepd}">Agencia Española de Protección de Datos</a>에 민원을 제기할 수도 있습니다.',
    },
  },
};
