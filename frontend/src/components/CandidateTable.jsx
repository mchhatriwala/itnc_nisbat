import { candidateName, candidatePlace } from '../data/demoData'
import Badge from './Badge'

function PhotoThumb({ candidate }) {
  const photo = candidate.mainPhoto || candidate.itsPhoto
  return photo
    ? <img className="candidate-thumb" src={photo} alt="" />
    : <span className="candidate-thumb candidate-thumb-empty" aria-hidden="true">{candidateName(candidate).slice(0, 1).toUpperCase()}</span>
}

export default function CandidateTable({ candidates, onOpen }) {
  return <div className="table-wrap"><table><thead><tr>
    <th>Candidate</th><th>Branch</th><th>Location</th><th>Review state (demo)</th><th>Updated</th>
  </tr></thead><tbody>{candidates.map(candidate => <tr key={candidate.id}>
    <td><button className="candidate-link" onClick={() => onOpen(candidate)}><PhotoThumb candidate={candidate}/><span><strong>{candidateName(candidate)}</strong><small>ITS {candidate.its} · {candidate.age} years</small></span></button></td>
    <td>{candidate.branch || '—'}</td><td>{candidatePlace(candidate)}</td><td><Badge>{candidate.status}</Badge></td><td>{candidate.updated}</td>
  </tr>)}</tbody></table>{!candidates.length && <p className="empty">No candidates found.</p>}</div>
}
