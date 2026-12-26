import CandidateTable from '../components/CandidateTable'

export default function ApprovalQueue({ candidates, onOpen }) {
  return <><div className="page-head"><p className="eyebrow">ADMIN WORKSPACE</p><h1>Review registrations</h1><p className="sub">Open a request to approve and assign a counselor or return it for correction.</p></div>
    <div className="section-head"><h2>Waiting for review <span className="count">{candidates.length}</span></h2></div><CandidateTable candidates={candidates} onOpen={onOpen}/>
  </>
}
