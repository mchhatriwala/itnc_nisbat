import Badge from '../components/Badge'

export default function MemberManagement({ page, title, role, members, setMembers, setNotice }) {
  const manageable = members.filter(([, memberRole]) => role === 'Super Admin' || memberRole !== 'Admin')
  return <><div className="page-head"><p className="eyebrow">{page === 'manage' ? 'ADMINISTRATION' : 'ITNC MEMBERS'}</p><h1>{title}</h1>
    <p className="sub">{page === 'manage' ? 'Manage active member access. Deactivation preserves assignment and audit history.' : 'Internal members and their current roles.'}</p>
  </div><div className="table-wrap"><table><thead><tr><th>Member</th><th>Role</th><th>Status</th>{page === 'manage' && <th>Action</th>}</tr></thead><tbody>
    {manageable.map(([name, memberRole, active]) => <tr key={name}><td><strong>{name}</strong><small>ITNC member</small></td><td>{memberRole}</td><td><Badge>{active ? 'Active' : 'Inactive'}</Badge></td>
      {page === 'manage' && <td><button className="text-button" onClick={() => setMembers(prev => prev.map(member => member[0] === name ? [member[0], member[1], !member[2]] : member))}>{active ? 'Deactivate' : 'Reactivate'}</button></td>}
    </tr>)}
  </tbody></table></div>{(role === 'Admin' || role === 'Super Admin') && page === 'manage' && <button className="secondary add-member" onClick={() => setNotice('Member invitation is not connected in demo mode.')}>＋ Add member</button>}</>
}
