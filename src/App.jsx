import { createContext, useContext, useEffect, useRef, useState } from 'react'
import * as zhResume from './resume-data'
import * as enResume from './resume-data-en'
import { translations, LANGUAGE_KEY, detectBrowserLanguage, readLanguageMode, saveLanguageMode } from './i18n'
import './App.css'

const fileDescriptors = [
  { id: 'about', kind: 'computer', extension: 'TXT' },
  { id: 'experience', kind: 'document', extension: 'DOC' },
  { id: 'projects', kind: 'folder', extension: 'DIR' },
  { id: 'skills', kind: 'disk', extension: 'SYS' },
  { id: 'contact', kind: 'mail', extension: 'MSG' },
]

const LocaleContext = createContext(null)
const useLocale = () => useContext(LocaleContext)

function PixelWordmark() {
  const glyphs = [
    ['11110','10001','10001','11110','10001','10001','11110'],
    ['01110','10001','10001','10001','10001','10001','01110'],
    ['10001','10001','10001','10101','10101','11011','10001'],
    ['11111','10000','10000','11110','10000','10000','11111'],
    ['10001','11001','11001','10101','10011','10011','10001'],
  ]
  return <svg className="pixel-wordmark" viewBox="0 0 33 7" aria-hidden="true" shapeRendering="crispEdges">{glyphs.flatMap((glyph, letter) => glyph.flatMap((row, y) => [...row].flatMap((pixel, x) => pixel === '1' ? <rect key={`${letter}-${x}-${y}`} x={letter * 6 + x} y={y} width="1" height="1" fill="currentColor" /> : [])))}<rect x="31" y="5" width="2" height="2" fill="#747b61" /></svg>
}

function PixelIcon({ kind = 'document', className = '' }) {
  return <svg className={`pixel-icon ${className}`} viewBox="0 0 32 32" aria-hidden="true" shapeRendering="crispEdges">
    {kind === 'computer' && <>
      <path fill="#282923" d="M4 2h24v21H19v4h7v3H6v-3h7v-4H4z" />
      <path fill="#f5f3e9" d="M6 4h20v17H6z" /><path fill="#b9c3aa" d="M8 6h16v12H8z" />
      <path fill="#282923" d="M11 9h2v2h-2zm8 0h2v2h-2zm-7 5h8v1h-8z" /><path fill="#f5f3e9" d="M9 28h14v1H9z" />
    </>}
    {kind === 'folder' && <>
      <path fill="#282923" d="M2 6h11l3 3h14v20H2z" />
      <path fill="#b8aa72" d="M4 8h8l3 3h13v16H4z" /><path fill="#e0d3a0" d="M3 13h26v14H3z" />
      <path fill="#f7edc3" d="M4 14h24v2H4z" /><path fill="#282923" d="M10 19h12v2H10z" />
    </>}
    {kind === 'document' && <>
      <path fill="#282923" d="M6 2h14l7 7v21H6z" /><path fill="#faf8ed" d="M8 4h11v7h6v17H8z" />
      <path fill="#b8b8ab" d="M21 5l3 4h-3z" /><path fill="#55584e" d="M11 14h11v1H11zm0 4h11v1H11zm0 4h8v1h-8z" />
    </>}
    {kind === 'disk' && <>
      <path fill="#282923" d="M4 2h21l4 4v24H4z" /><path fill="#b5beb3" d="M6 4h18l3 3v21H6z" />
      <path fill="#faf8ed" d="M9 4h13v9H9zm0 15h15v9H9z" /><path fill="#282923" d="M18 4h3v7h-3zm-7 18h11v1H11zm0 3h9v1h-9z" />
    </>}
    {kind === 'mail' && <>
      <path fill="#282923" d="M2 7h28v22H2z" /><path fill="#f5f3e9" d="M4 9h24v18H4z" />
      <path fill="none" stroke="#282923" strokeWidth="1.5" d="m4 10 12 10 12-10M4 27l8-10m16 10-8-10" />
      <path fill="#a2ad96" d="M23 4h6v7h-6z" />
    </>}
  </svg>
}

function DetailList({ items }) {
  const { t } = useLocale()
  return <ul className="detail-list">{items.map(item => typeof item === 'string' ? <li key={item}>{item}</li> : <li key={item.lead}><strong>{item.lead}{t.colon}</strong>{item.text}</li>)}</ul>
}

function ProjectDetail({ project }) {
  return <article className="project-detail">
    <div className="document-heading"><h2>{project.title}</h2>{project.period && <p className="date">{project.period}</p>}</div>
    <p className="document-lead">{project.description}</p>
    {project.tech && <p className="technology-line">{project.tech.join(' / ')}</p>}
    {project.highlights && <DetailList items={project.highlights} />}
  </article>
}

function About({ navigate }) {
  const { t, data: { profile } } = useLocale()
  return <>
    <div className="about-heading">
      <div><p className="wordmark" aria-hidden="true"><PixelWordmark /></p><h1>{t.name}</h1><p className="english-name">WU BOWEN / SOFTWARE ENGINEER</p></div>
      <div className="hello-computer"><PixelIcon kind="computer" /><span>Hello, world.</span></div>
    </div>
    <div className="intro-line"><strong>{profile.title}</strong><span>{profile.focus}</span></div>
    <p className="about-summary">{profile.summary}</p>
    <div className="about-footer">
      <div className="current-note"><span className="square-dot" />{t.currentWork}<strong>{t.currentCompany}</strong><span>{t.currentRole}</span></div>
      <button className="classic-button" onClick={() => navigate('projects')}>{t.browseProjects} <span aria-hidden="true">→</span></button>
    </div>
    <div className="file-footnote"><span>{t.since}</span><span>{t.updated} / {profile.updated}</span></div>
  </>
}

function Experience() {
  const { t, data: { experiences } } = useLocale()
  return <><div className="document-heading"><h1>{t.experience}</h1><p>{t.experienceSubtitle}</p></div>
    {experiences.map(exp => <article className="experience-entry" key={exp.company}>
      <p className="date">{exp.dates}</p><h2>{exp.company}</h2><p className="entry-role">{exp.role}</p>
      {exp.description && <p>{exp.description}</p>}{exp.highlights && <DetailList items={exp.highlights} />}
      <p className="technology-line">{exp.tech.join(' / ')}</p>
    </article>)}
    <section className="education-entry"><h2>{t.education}</h2><p>{t.school}</p><p className="date">{t.schoolDates}</p></section>
  </>
}

function ProjectDirectory({ selected, select }) {
  const { t, data: { projects, otherProjects } } = useLocale()
  const all = [...projects, ...otherProjects]
  if (selected !== null) return <><button className="back-link" onClick={() => select(null)}>← {t.backProjects}</button><ProjectDetail project={all[selected]} /></>
  return <><div className="document-heading"><h1>{t.projects}</h1><p>{t.projectSummary(projects.length, otherProjects.length)}</p></div>
    <p className="directory-path">BOWEN / WORK / PROJECTS</p>
    <div className="directory-list">{all.map((project, index) => <button className="directory-row" key={project.title} onClick={() => select(index)}>
      <PixelIcon kind={index < projects.length ? 'folder' : 'document'} /><span className="directory-name"><strong>{project.title}</strong><span>{project.period || t.aiRole}</span></span><span className="file-type">{index < projects.length ? t.featured : t.additional}</span><span className="row-arrow" aria-hidden="true">↗</span>
    </button>)}</div>
  </>
}

function Skills() {
  const { t, data: { skillGroups } } = useLocale()
  return <><div className="document-heading"><h1>{t.skills}</h1><p>{t.skillsSubtitle}</p></div>
    <div className="skills-table">{skillGroups.map(group => <section key={group.title}><h2>{group.title}</h2><p>{group.items.join(' · ')}</p></section>)}</div>
  </>
}

function Contact() {
  const { t, data: { profile } } = useLocale()
  return <><div className="document-heading"><h1>{t.contact}</h1><p>LET'S BUILD SOMETHING.</p></div>
    <div className="contact-illustration"><PixelIcon kind="mail" /><span>TO: WU BOWEN</span></div>
    <dl className="contact-list"><div><dt>{t.email}</dt><dd><a href={`mailto:${profile.email}`}>{profile.email} ↗</a></dd></div><div><dt>{t.phone}</dt><dd><a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>{profile.phone} ↗</a></dd></div><div><dt>{t.blog}</dt><dd><a href={profile.blog} target="_blank" rel="noreferrer">blog.csdn.net/weixin_43548119 ↗</a></dd></div></dl>
  </>
}

function PrintResume() {
  const { t, data: { profile, skillGroups, projects, otherProjects } } = useLocale()
  return <article className="print-resume"><h1>{t.name}</h1><p>{profile.title}{t.printSeparator}{profile.focus}</p><p>{profile.email}{t.printSeparator}{profile.phone}{t.printSeparator}{profile.blog}</p><h2>{t.profile}</h2><p>{profile.summary}</p><h2>{t.coreSkills}</h2>{skillGroups.map(group => <p key={group.title}><strong>{group.title}{t.colon}</strong>{group.items.join(t.listSeparator)}</p>)}<Experience /><h2>{t.selectedProjects}</h2>{projects.map(project => <ProjectDetail key={project.title} project={project} />)}<h2>{t.otherProjects}</h2>{otherProjects.map(project => <ProjectDetail key={project.title} project={project} />)}</article>
}

function App() {
  const [languageMode, setLanguageMode] = useState(readLanguageMode)
  const [browserLanguage, setBrowserLanguage] = useState(detectBrowserLanguage)
  const language = languageMode === 'auto' ? browserLanguage : languageMode
  const t = translations[language]
  const data = language === 'zh' ? zhResume : enResume
  const { profile, projects, otherProjects } = data
  const files = fileDescriptors.map((file, index) => ({ ...file, ...t.files[index] }))

  useEffect(() => {
    const onLanguageChange = () => setBrowserLanguage(detectBrowserLanguage())
    const onStorage = event => { if (event.key === LANGUAGE_KEY || event.key === null) setLanguageMode(readLanguageMode()) }
    window.addEventListener('languagechange', onLanguageChange)
    window.addEventListener('storage', onStorage)
    return () => { window.removeEventListener('languagechange', onLanguageChange); window.removeEventListener('storage', onStorage) }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
    document.documentElement.dataset.language = language
    document.title = t.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description)
  }, [language, t])

  function changeLanguage(mode) { setLanguageMode(mode); saveLanguageMode(mode) }

  const [active, setActive] = useState(() => files.some(file => file.id === location.hash.slice(1)) ? location.hash.slice(1) : 'about')
  const [opened, setOpened] = useState(true)
  const [maximized, setMaximized] = useState(false)
  const [selected, setSelected] = useState(null)
  const [startOpen, setStartOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const [helpOpen, setHelpOpen] = useState(true)
  const [helpRequested, setHelpRequested] = useState(false)
  const [clock, setClock] = useState(new Date())
  const bodyRef = useRef(null)
  const startRef = useRef(null)
  const menuRef = useRef(null)
  const activeFile = files.find(file => file.id === active)

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 60000)
    const onKey = event => { if (event.key === 'Escape') { setMenu(null); setStartOpen(false) } }
    const onHash = () => { const id = location.hash.slice(1); if (fileDescriptors.some(file => file.id === id)) { setActive(id); setSelected(null); setOpened(true) } }
    const outside = event => { if (!startRef.current?.contains(event.target)) setStartOpen(false); if (!menuRef.current?.contains(event.target)) setMenu(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', outside)
    window.addEventListener('hashchange', onHash)
    return () => { clearInterval(timer); document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', outside); window.removeEventListener('hashchange', onHash) }
  }, [])

  function resetDocumentPosition() {
    if (bodyRef.current) { bodyRef.current.scrollTop = 0; bodyRef.current.focus({ preventScroll: true }) }
    if (window.matchMedia('(max-width: 680px)').matches) window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function navigate(id) {
    setActive(id); setSelected(null); setOpened(true); setMenu(null); setStartOpen(false)
    history.replaceState(null, '', `#${id}`)
    resetDocumentPosition()
  }
  function selectProject(index) { setSelected(index); resetDocumentPosition() }
  const time = new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(clock)

  return <LocaleContext.Provider value={{ t, data }}>
    <div className="desktop-shell">
      <header className="system-menu"><a className="system-brand" href="#about" onClick={event => { event.preventDefault(); navigate('about') }}><span className="brand-chip" aria-hidden="true">B</span>BOWEN OS</a>
        <nav className="menu-actions" aria-label={t.systemMenu} ref={menuRef}>
          <div className="menu-parent"><button aria-expanded={menu === 'file'} onClick={() => setMenu(menu === 'file' ? null : 'file')}>{t.file}</button>{menu === 'file' && <div className="system-dropdown"><button onClick={() => navigate('about')}>{t.openProfile}</button><button onClick={() => { setMenu(null); window.print() }}>{t.printFull}…</button><hr /><button onClick={() => { setOpened(false); setMenu(null) }}>{t.closeWindow}</button></div>}</div>
          <div className="menu-parent"><button aria-expanded={menu === 'view'} onClick={() => setMenu(menu === 'view' ? null : 'view')}>{t.view}</button>{menu === 'view' && <div className="system-dropdown">{files.map(file => <button key={file.id} onClick={() => navigate(file.id)}>{file.label}</button>)}<hr /><button onClick={() => { setMaximized(!maximized); setOpened(true); setMenu(null) }}>{maximized ? t.restoreWindow : t.enlargeWindow}</button></div>}</div>
          <button onClick={() => { setHelpOpen(true); setHelpRequested(true); setMaximized(false) }} aria-controls="desktop-help">{t.help}</button>
        </nav><span className="menu-right">PERSONAL COMPUTER <span className="menu-separator">/</span> <span className="system-date">2026</span></span><div className="locale-switch"><label className="visually-hidden" htmlFor="site-language">{t.language}</label><select id="site-language" value={languageMode} onChange={event => changeLanguage(event.target.value)}><option value="auto">{t.automatic} / {language === 'zh' ? '中' : 'EN'}</option><option value="zh">中文</option><option value="en">English</option></select></div>
      </header>

      <main className={`desktop ${maximized ? 'desktop-maximized' : ''}`} aria-label={t.desktop}>
        <nav className="desktop-files" aria-label={t.resumeFiles}>{files.map(file => <button className={`desktop-file ${active === file.id && opened ? 'selected' : ''}`} key={file.id} onClick={() => navigate(file.id)} aria-current={active === file.id && opened ? 'page' : undefined}><PixelIcon kind={file.kind} /><span>{file.label}</span></button>)}</nav>

        <div className="desktop-workspace">
          {opened ? <section className={`main-window classic-window ${maximized ? 'is-maximized' : ''}`} aria-label={activeFile.label}>
            <div className="window-titlebar" onDoubleClick={() => setMaximized(!maximized)}><span className="window-emblem" aria-hidden="true"><PixelIcon kind={activeFile.kind} /></span><span className="window-title" aria-live="polite">{active === 'projects' && selected !== null ? [...projects, ...otherProjects][selected].title : activeFile.name}</span><span className="window-controls"><button aria-label={t.minimizeWindow} onClick={() => setOpened(false)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 9h8" /></svg></button><button aria-label={maximized ? t.restoreWindow : t.maximizeWindow} onClick={() => setMaximized(!maximized)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2h8v8H2zM2 4h8" /></svg></button><button aria-label={t.closeWindow} onClick={() => setOpened(false)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6m0-6-6 6" /></svg></button></span></div>
            <div className="window-toolbar"><span><span className="toolbar-drive">C:</span> / BOWEN / {activeFile.extension === 'DIR' ? 'PROJECTS' : activeFile.name}</span><button onClick={() => window.print()} title={t.printFull}>{t.print}</button></div>
            <div className={`window-body ${active === 'about' ? 'about-body' : ''}`} ref={bodyRef} tabIndex={-1}>
              {active === 'about' && <About navigate={navigate} />}
              {active === 'experience' && <Experience />}
              {active === 'projects' && <ProjectDirectory selected={selected} select={selectProject} />}
              {active === 'skills' && <Skills />}
              {active === 'contact' && <Contact />}
            </div>
            <footer className="window-status"><span>{active === 'projects' ? t.projectCount(projects.length + otherProjects.length) : t.resume}<span className="status-divider">│</span>{activeFile.extension} {t.fileSuffix}</span><span>{t.updatedContent} {profile.updated}</span><span className="resize-grip" aria-hidden="true" /></footer>
          </section> : <div className="desktop-empty"><PixelIcon kind={activeFile.kind} /><p>{t.windowHidden}</p><button className="classic-button" onClick={() => setOpened(true)}>{t.reopen} {activeFile.label}</button></div>}

          {!maximized && <aside className={`desktop-aside ${helpRequested && helpOpen ? 'mobile-help' : ''}`}>
            <section className="classic-window project-index"><div className="small-titlebar"><PixelIcon kind="folder" /><h2>{t.diskDirectory}</h2><span>{projects.length + otherProjects.length} ITEMS</span></div><div className="index-content"><p className="index-path">C:\BOWEN\WORK</p>{projects.map((project, index) => <button key={project.title} onClick={() => { navigate('projects'); setSelected(index) }}><PixelIcon kind="folder" /><span>{project.title}</span></button>)}<button className="index-all" onClick={() => navigate('projects')}>{t.allProjects} →</button></div><div className="index-footer">{t.chooseFolder}</div></section>
            {helpOpen && <section className="readme-note" id="desktop-help" aria-label={t.instructions}><div className="note-title"><h2>READ ME FIRST</h2><button aria-label={t.closeHelp} onClick={() => { setHelpOpen(false); setHelpRequested(false) }}>×</button></div><p>{t.hello}</p><p>{t.guide}</p><p>{t.printGuide}</p><span className="note-signature">— Bowen</span></section>}
            <div className="desktop-stamp">BUILT WITH CARE.<br />ONE FILE AT A TIME.<span>{t.desktopCaption}</span></div>
          </aside>}
        </div>
      </main>

      <footer className="taskbar"><div className="start-container" ref={startRef}><button className={`start-button ${startOpen ? 'pressed' : ''}`} aria-expanded={startOpen} aria-controls="start-menu" onClick={() => setStartOpen(!startOpen)}><span className="brand-chip" aria-hidden="true">B</span>{t.start}</button>{startOpen && <nav id="start-menu" className="start-menu" aria-label={t.startMenu}><div className="start-menu-brand">BOWEN <span>PERSONAL EDITION</span></div>{files.map(file => <button key={file.id} onClick={() => navigate(file.id)}><PixelIcon kind={file.kind} />{file.label}</button>)}<hr /><button onClick={() => { setStartOpen(false); window.print() }}><PixelIcon kind="document" />{t.printFull}</button></nav>}</div><span className="taskbar-separator" /><button className={`task-button ${opened ? 'task-active' : ''}`} onClick={() => setOpened(!opened)} aria-label={opened ? t.hideResume : t.restoreResume}><PixelIcon kind={activeFile.kind} /><span>{activeFile.name}</span></button><span className="taskbar-message">{t.welcome}</span><div className="taskbar-clock" title={Intl.DateTimeFormat().resolvedOptions().timeZone}><span className="online-dot" aria-hidden="true" /><time>{time}</time><span className="clock-zone">LOCAL</span></div></footer>
    </div>
    <PrintResume />
  </LocaleContext.Provider>
}

export default App
