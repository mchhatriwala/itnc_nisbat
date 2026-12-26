export default function Reports({ candidates }) {
  const states = ['Pending Review', 'Approved', 'In Progress', 'Matched']
  return <><div className="page-head"><p className="eyebrow">SUPER ADMIN</p><h1>Reports</h1><p className="sub">A simple overview of candidate review activity.</p></div>
    <section className="list-section"><h2>Registration review states (demo)</h2><div className="report-list">{states.map(status => {
      const count = candidates.filter(candidate => candidate.status === status).length
      return <div key={status}><span>{status}</span><div className="bar"><i style={{ width: `${Math.max(10, count / candidates.length * 100)}%` }}/></div><strong>{count}</strong></div>
    })}</div></section><p className="form-help">Report data is demo-only. Export and custom report configuration will be connected after backend decisions are confirmed.</p>
  </>
}
