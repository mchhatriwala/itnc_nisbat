import CandidateTable from '../components/CandidateTable'

export default function CandidateList({ role, title, candidates, query, setQuery, statusFilter, setStatusFilter, onRegister, onOpen }) {
  const subtitle = role === 'Mudaresat' ? 'Only candidates you registered are shown here.' : role === 'Counselor' ? 'Only candidates assigned to you are shown here.' : 'Open a candidate to review their details and work.'
  return <><div className="page-head"><p className="eyebrow">{role === 'Mudaresat' ? 'PRIVATE TO YOUR ACCOUNT' : role === 'Counselor' ? 'ASSIGNED TO YOU' : 'CANDIDATE RECORDS'}</p><h1>{title}</h1><p className="sub">{subtitle}</p></div>
    <div className="toolbar"><label className="search"><span aria-hidden="true">⌕</span><input aria-label="Search candidates" placeholder="Search by name, ITS ID, watan, or address" value={query} onChange={e => setQuery(e.target.value)}/></label>
      {(role === 'Admin' || role === 'Super Admin') && <label className="filter">Review state <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>{['All', 'Pending Review', 'Returned for Correction', 'Approved', 'In Progress', 'Matched', 'Closed'].map(status => <option key={status}>{status}</option>)}</select></label>}
      {role !== 'Mudaresat' && <button className="primary" onClick={onRegister}>＋ Register candidate</button>}
    </div><CandidateTable candidates={candidates} onOpen={onOpen}/>
  </>
}
