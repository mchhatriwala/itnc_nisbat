import { useEffect, useMemo, useRef, useState } from 'react'
import {
  blankDraft, candidateName,
  displayName, initialCandidates, initialMembers, navFor,
} from './data/demoData'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import RegisterCandidate from './pages/RegisterCandidate'
import CandidateDetail from './pages/CandidateDetail'
import CandidateList from './pages/CandidateList'
import ApprovalQueue from './pages/ApprovalQueue'
import MemberManagement from './pages/MemberManagement'
import Reports from './pages/Reports'

export default function App() {
  const [role, setRole] = useState('')
  const [page, setPage] = useState('dashboard')
  const [candidates, setCandidates] = useState(initialCandidates)
  const [members, setMembers] = useState(initialMembers)
  const [selectedId, setSelectedId] = useState('')
  const [profile, setProfile] = useState(null)
  const [editing, setEditing] = useState(false)
  const [registrationStep, setRegistrationStep] = useState(1)
  const [draft, setDraft] = useState(blankDraft)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [notice, setNotice] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [assignTo, setAssignTo] = useState('')
  const [matchDraft, setMatchDraft] = useState({ to: '', status: '' })
  const [question, setQuestion] = useState('')
  const [questionOpen, setQuestionOpen] = useState(false)
  const menuButton = useRef(null)
  const closeButton = useRef(null)
  const wasMenuOpen = useRef(false)

  useEffect(() => {
    if (menuOpen) closeButton.current?.focus()
    else if (wasMenuOpen.current) menuButton.current?.focus()
    wasMenuOpen.current = menuOpen
  }, [menuOpen])

  const selected = candidates.find(candidate => candidate.id === selectedId)
  const navigation = navFor(role)
  const visible = useMemo(() => candidates
    .filter(candidate => role === 'Mudaresat'
      ? candidate.registeredBy === 'Mudaresat'
      : role === 'Counselor' ? candidate.counselor === 'Sana Ali' : true)
    .filter(candidate => `${candidateName(candidate)} ${candidate.its} ${candidate.watan} ${candidate.address}`.toLowerCase().includes(query.toLowerCase()))
    .filter(candidate => statusFilter === 'All' || candidate.status === statusFilter),
  [candidates, role, query, statusFilter])

  const updateCandidate = (id, changes) => setCandidates(current => current.map(candidate =>
    candidate.id === id ? { ...candidate, ...changes, updated: 'Just now' } : candidate))

  const navigate = nextPage => {
    setPage(nextPage)
    setSelectedId('')
    setEditing(false)
    setQuestionOpen(false)
    setMenuOpen(false)
    setNotice('')
    if (nextPage === 'register') {
      setRegistrationStep(1)
      setDraft({ ...blankDraft })
    }
  }

  const openCandidate = candidate => {
    setSelectedId(candidate.id)
    setProfile({ ...candidate })
    setAssignTo(candidate.counselor || '')
    setMatchDraft({ to: '', status: '' })
    setEditing(false)
    setQuestionOpen(false)
  }

  const lookupDemo = () => {
    if (!draft.its.trim()) {
      setNotice('Enter an ITS ID to look up demo details.')
      return
    }
    setDraft(current => ({ ...current, name_en: `Demo candidate ${current.its.trim()}`, age: '25', address: 'Fictional address', watan: 'Demo location', date_created: '2026-12-26', last_synced_at: '2026-12-26' }))
    setRegistrationStep(2)
    setNotice('Demo-only details loaded. These are fictional and are not from the ITS API.')
  }

  const submitCandidate = () => {
    if (!draft.its.trim() || !draft.name_en.trim()) {
      setNotice('Enter an ITS ID and English name to continue.')
      return
    }
    const memberITS = { Mudaresat: 72001, Counselor: 71001, Admin: 73001, 'Super Admin': 73002 }[role]
    const today = new Date().toISOString().slice(0, 10)
    const candidate = {
      ...draft,
      its: Number(draft.its),
      id: `T-${draft.its.trim()}`,
      age: Number(draft.age || 0),
      member_its: memberITS,
      date_created: draft.date_created || today,
      last_synced_at: draft.last_synced_at || today,
      candidate_date_created: today,
      registeredBy: role,
      counselor: role === 'Counselor' ? 'Sana Ali' : '',
      status: 'Pending Review',
      updated: 'Just now',
      questionnaires: [],
      matchmaking: [],
    }
    setCandidates(current => [candidate, ...current])
    setDraft({ ...blankDraft })
    setNotice('Registration saved in this demo and submitted for review.')
    setPage(role === 'Mudaresat' ? 'candidates' : 'dashboard')
  }

  const saveProfile = () => {
    updateCandidate(selected.id, {
      ...profile,
      its: Number(profile.its || selected.its),
      age: Number(profile.age || 0),
      height: Number(profile.height || 0),
      darajah: Number(profile.darajah || 0),
      status: role === 'Mudaresat' ? 'Pending Review' : selected.status,
    })
    setEditing(false)
    setNotice(role === 'Mudaresat' ? 'Profile changes submitted for review.' : 'Profile changes saved.')
  }

  const approveAndAssign = () => {
    if (!assignTo) {
      setNotice('Choose a counselor before approving this registration.')
      return
    }
    updateCandidate(selected.id, { status: 'Approved', counselor: assignTo })
    setNotice(`Approved and assigned to ${assignTo}.`)
  }

  const addMatchmaking = () => {
    const target = candidates.find(candidate => candidate.its === Number(matchDraft.to))
    if (!target || !matchDraft.status.trim()) {
      setNotice('Choose another candidate and enter a matchmaking status.')
      return
    }
    const record = {
      matchmaking_id: Date.now(),
      from_candidate_its: selected.its,
      from_member_its: role === 'Counselor' ? 71001 : 71002,
      to_candidate_its: target.its,
      to_member_its: target.counselor === 'Sana Ali' ? 71001 : target.counselor ? 71002 : null,
      matchmaking_status: matchDraft.status.trim().slice(0, 20),
      date_created: new Date().toISOString(),
    }
    updateCandidate(selected.id, { matchmaking: [...(selected.matchmaking || []), record] })
    setMatchDraft({ to: '', status: '' })
    setNotice('Matchmaking history entry saved in this demo.')
  }

  const addQuestionnaire = () => {
    if (!question.trim()) {
      setNotice('Add a short questionnaire note before saving.')
      return
    }
    const entry = { id: Date.now(), text: question.trim(), author: displayName(role), date: new Date().toLocaleString() }
    updateCandidate(selected.id, { questionnaires: [...(selected.questionnaires || []), entry] })
    setQuestion('')
    setQuestionOpen(false)
    setNotice('Questionnaire entry added to history.')
  }

  if (!role) return <Login onLogin={setRole}/>

  const title = selected ? candidateName(selected) : ({
    dashboard: 'Overview', register: 'Register a candidate',
    candidates: navigation.find(item => item.id === 'candidates')?.label || 'Candidates',
    search: 'Search candidates', approvals: 'Review registrations',
    members: 'Member directory', manage: 'Manage members', reports: 'Reports',
  }[page] || 'Overview')

  let content
  if (selected) {
    content = <CandidateDetail candidate={selected} role={role} profile={profile} setProfile={setProfile}
      editing={editing} setEditing={setEditing} assignTo={assignTo} setAssignTo={setAssignTo}
      candidates={candidates} matchDraft={matchDraft} setMatchDraft={setMatchDraft}
      question={question} setQuestion={setQuestion} questionOpen={questionOpen} setQuestionOpen={setQuestionOpen}
      onBack={() => { setSelectedId(''); setEditing(false) }} onSaveProfile={saveProfile}
      onApprove={approveAndAssign} onReturn={() => { updateCandidate(selected.id, { status: 'Returned for Correction' }); setNotice('Returned to registering member for correction.') }}
      onSaveMatch={addMatchmaking} onSaveQuestion={addQuestionnaire}/>
  } else if (page === 'dashboard') {
    content = <Dashboard role={role} candidates={visible} allCandidates={candidates} onNavigate={navigate} onOpen={openCandidate}/>
  } else if (page === 'register') {
    content = <RegisterCandidate role={role} step={registrationStep} setStep={setRegistrationStep} draft={draft} setDraft={setDraft} onLookup={lookupDemo} onSubmit={submitCandidate}/>
  } else if (page === 'candidates' || page === 'search') {
    content = <CandidateList role={role} title={title} candidates={visible} query={query} setQuery={setQuery}
      statusFilter={statusFilter} setStatusFilter={setStatusFilter} onRegister={() => navigate('register')} onOpen={openCandidate}/>
  } else if (page === 'approvals') {
    content = <ApprovalQueue candidates={candidates.filter(candidate => candidate.status === 'Pending Review')} onOpen={openCandidate}/>
  } else if (page === 'members' || page === 'manage') {
    content = <MemberManagement page={page} title={title} role={role} members={members} setMembers={setMembers} setNotice={setNotice}/>
  } else {
    content = <Reports candidates={candidates}/>
  }

  return <div className="app" onKeyDown={event => { if (event.key === 'Escape') setMenuOpen(false) }}>
    <aside id="main-navigation" className={'sidebar ' + (menuOpen ? 'open' : '')}>
      <button ref={closeButton} className="drawer-close" onClick={() => setMenuOpen(false)}>Close navigation <span aria-hidden="true">×</span></button>
      <a className="brand" href="#" onClick={event => { event.preventDefault(); navigate('dashboard') }}><span className="brand-mark">I</span><span>ITNC <small>MEMBER PORTAL</small></span></a>
      <div className="workspace-label">WORKSPACE</div>
      <nav aria-label="Main navigation">{navigation.map(item => <button key={item.id} className={page === item.id ? 'active' : ''} onClick={() => navigate(item.id)}><span className="nav-dot" aria-hidden="true"/>{item.label}{item.id === 'approvals' && <span className="nav-count">{candidates.filter(candidate => candidate.status === 'Pending Review').length}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><span className="online-dot"/> Internal workspace<br/><small>ITNC · {role}</small></div>
    </aside>
    <main className="main"><header className="topbar">
      <button ref={menuButton} className="menu-toggle" aria-label="Toggle navigation" aria-controls="main-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      <div className="crumb">ITNC <span>/</span> {title}</div>
      <div className="user"><span className="avatar">{displayName(role).slice(0, 1)}</span><span>{displayName(role)}<small>{role}</small></span><button className="logout" onClick={() => { setSelectedId(''); setProfile(null); setEditing(false); setRole(''); setPage('dashboard'); setMenuOpen(false) }}>Log out</button></div>
    </header><div className="content">{notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}{content}</div></main>
  </div>
}
