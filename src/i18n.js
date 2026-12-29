export const LANGUAGE_KEY = 'bowen-resume-language'
export const isLanguageMode = value => ['auto', 'zh', 'en'].includes(value)

// Use the first supported language in the browser's ordered preferences.
export function detectBrowserLanguage(browser = globalThis.navigator) {
  const preferences = browser?.languages?.length ? browser.languages : [browser?.language]
  for (const language of preferences) {
    if (/^zh(?:[-_]|$)/i.test(language)) return 'zh'
    if (/^en(?:[-_]|$)/i.test(language)) return 'en'
  }
  return 'en'
}

export function readLanguageMode() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY)
    return isLanguageMode(saved) ? saved : 'auto'
  } catch { return 'auto' }
}

export function saveLanguageMode(mode) {
  try {
    if (mode === 'auto') localStorage.removeItem(LANGUAGE_KEY)
    else localStorage.setItem(LANGUAGE_KEY, mode)
  } catch { /* The current selection still works when storage is unavailable. */ }
}

export const translations = {
  zh: {
    files: [{ label: '关于我', name: '关于我.txt' }, { label: '工作经历', name: '工作经历.doc' }, { label: '项目档案', name: '项目档案' }, { label: '技术清单', name: '技术清单.sys' }, { label: '联系我', name: '联系我.msg' }],
    name: '伍博文', colon: '：', listSeparator: '、', printSeparator: '｜', currentWork: '当前工作', currentCompany: '狂想代码 / Crazy Idea', currentRole: 'Ocean Platform 核心模块负责人', browseProjects: '浏览项目档案', since: '从 2019 年开始，持续构建业务系统。', updated: '更新',
    experience: '工作经历', experienceSubtitle: '企业业务系统与 AI 应用开发', education: '教育背景', school: '四川大学锦江学院 · 软件工程 · 本科', schoolDates: '2015.09 — 2019.06',
    projects: '项目档案', projectSummary: (selected, additional) => `${selected} 个重点项目 / ${additional} 个其他代表项目`, backProjects: '返回项目目录', aiRole: '狂想代码 · AI 应用开发', featured: '重点项目', additional: '代表项目', skills: '技术清单', skillsSubtitle: '从领域建模到 AI 集成',
    contact: '保持联系', email: '电子邮件', phone: '电话', blog: '技术博客', profile: '个人简介', coreSkills: '核心技能', selectedProjects: '重点项目', otherProjects: '其他代表项目',
    systemMenu: '系统菜单', file: '文件', view: '查看', help: '帮助', openProfile: '打开个人档案', printFull: '打印完整简历', closeWindow: '关闭窗口', restoreWindow: '还原窗口', enlargeWindow: '放大窗口', maximizeWindow: '最大化窗口', minimizeWindow: '最小化窗口',
    desktop: '个人简历桌面', resumeFiles: '简历文件', print: '打印简历', resume: '个人简历', fileSuffix: '文件', updatedContent: '内容更新', projectCount: count => `${count} 个项目`, windowHidden: '档案窗口已收起', reopen: '重新打开',
    diskDirectory: '磁盘目录', allProjects: '查看全部项目', chooseFolder: '选择一个文件夹，查看具体工作。', instructions: '使用说明', closeHelp: '关闭使用说明', hello: '你好，欢迎来到我的桌面。', guide: '从桌面文件打开简历，或从项目目录浏览具体工作。单击即可打开。', printGuide: '你也可以在“文件”菜单里，打印一份完整简历。', desktopCaption: '伍博文的个人工作桌面',
    start: '开始', startMenu: '开始菜单', hideResume: '收起简历窗口', restoreResume: '恢复简历窗口', welcome: '欢迎来到我的个人桌面。', language: '显示语言 / Display language', automatic: '自动',
    pageTitle: '伍博文｜高级软件工程师 · AI 应用集成', description: '伍博文的个人简历：企业业务系统、Ocean Platform、AI Agent 与 RAG 应用开发经历。',
  },
  en: {
    files: [{ label: 'About', name: 'About.txt' }, { label: 'Experience', name: 'Experience.doc' }, { label: 'Projects', name: 'Projects' }, { label: 'Skills', name: 'Skills.sys' }, { label: 'Contact', name: 'Contact.msg' }],
    name: 'Bowen Wu', colon: ': ', listSeparator: ', ', printSeparator: ' | ', currentWork: 'CURRENT WORK', currentCompany: 'Crazy Idea', currentRole: 'Ocean Platform · Core Module Owner', browseProjects: 'Explore projects', since: 'Building business systems since 2019.', updated: 'Updated',
    experience: 'Experience', experienceSubtitle: 'Enterprise systems & AI applications', education: 'Education', school: "Jinjiang College, Sichuan University · Bachelor's Degree in Software Engineering", schoolDates: 'Sep 2015 — Jun 2019',
    projects: 'Projects', projectSummary: (selected, additional) => `${selected} selected projects / ${additional} additional projects`, backProjects: 'Back to projects', aiRole: 'Crazy Idea · AI Application Development', featured: 'Selected', additional: 'Additional', skills: 'Skills', skillsSubtitle: 'From domain modeling to AI integration',
    contact: 'Get in touch', email: 'Email', phone: 'Phone', blog: 'Technical blog', profile: 'Profile', coreSkills: 'Skills', selectedProjects: 'Selected Projects', otherProjects: 'Additional Projects',
    systemMenu: 'System menu', file: 'File', view: 'View', help: 'Help', openProfile: 'Open personal profile', printFull: 'Print full resume', closeWindow: 'Close window', restoreWindow: 'Restore window', enlargeWindow: 'Enlarge window', maximizeWindow: 'Maximize window', minimizeWindow: 'Minimize window',
    desktop: 'Personal resume desktop', resumeFiles: 'Resume files', print: 'Print resume', resume: 'Resume', fileSuffix: 'file', updatedContent: 'Updated', projectCount: count => `${count} projects`, windowHidden: 'The resume window is hidden.', reopen: 'Reopen',
    diskDirectory: 'Disk Directory', allProjects: 'All projects', chooseFolder: 'Open a folder to explore the work.', instructions: 'Desktop guide', closeHelp: 'Close desktop guide', hello: 'Hello. Welcome to my desktop.', guide: 'Open a desktop file to read my resume, or explore the project directory. Just click to open.', printGuide: 'For a complete copy, choose “Print full resume” from the File menu.', desktopCaption: "Bowen's personal workspace",
    start: 'Start', startMenu: 'Start menu', hideResume: 'Hide resume window', restoreResume: 'Restore resume window', welcome: 'Welcome to my personal desktop.', language: 'Display language / 显示语言', automatic: 'Auto',
    pageTitle: 'Bowen Wu | Senior Software Engineer · AI Integration', description: 'Bowen Wu: enterprise software, Ocean Platform, AI agents, and RAG application development.',
  },
}
