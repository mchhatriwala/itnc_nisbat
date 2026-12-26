export const roles = ['Mudaresat', 'Counselor', 'Admin', 'Super Admin']
export const counselors = ['Sana Ali', 'Omar Khan']
export const blankDraft = {
  its: '', name_en: '', name_ar: '', age: '', gender: null, height: '', marital_status: '',
  jamaat: '', jamaat_id: '', address: '', watan: '', phone: '', email: '', whatsapp: '',
  date_created: '', last_synced_at: '', branch: '', darajah: '', mother_name: '',
  qualification: '', about_yourself: '', hobbies: '', spouse_preferences: '',
  parents_view: '', member_remarks: '', member_its: '', candidate_date_created: '',
}

const rawCandidates = [
  { id: 'T-24018', name: 'Amina Rahman', city: 'Toronto', registeredBy: 'Mudaresat', counselor: '', status: 'Pending Review', updated: 'Today', phone: '••• ••• 4821', notes: 'Profile information needs review.' },
  { id: 'T-24017', name: 'Yusuf Ahmed', city: 'Mississauga', registeredBy: 'Mudaresat', counselor: 'Omar Khan', status: 'In Progress', updated: 'Yesterday', phone: '••• ••• 9360', notes: 'Initial questionnaire completed.' },
  { id: 'T-24016', name: 'Maryam Siddiqui', city: 'Brampton', registeredBy: 'Counselor', counselor: 'Sana Ali', status: 'Approved', updated: '18 Dec 2026', phone: '••• ••• 7315', notes: 'Awaiting counselor follow-up.' },
  { id: 'T-24015', name: 'Ibrahim Noor', city: 'Toronto', registeredBy: 'Admin', counselor: 'Omar Khan', status: 'Matched', updated: '17 Dec 2026', phone: '••• ••• 2084', notes: 'Candidate has been matched.' },
]

export const initialCandidates = rawCandidates.map((candidate, index) => {
  const { id, name, city, notes, ...fields } = candidate
  return {
  ...fields,
  id,
  its: Number(id.slice(2)),
  name_en: name,
  name_ar: ['أمينة رحمن', 'يوسف أحمد', 'مريم صديقي', 'إبراهيم نور'][index],
  gender: null,
  age: [24, 28, 26, 31][index],
  height: [162, 176, 158, 181][index],
  marital_status: 'Not specified',
  jamaat_id: 12,
  jamaat: 'Demo jamaat',
  address: `Fictional address ${index + 1}`,
  watan: city,
  email: `member${index + 1}@example.test`,
  whatsapp: candidate.phone,
  date_created: `2026-12-${24 - index}`,
  last_synced_at: `2026-12-${25 - index}`,
  branch: ['North', 'West', 'Central', 'North'][index],
  darajah: index + 3,
  mother_name: 'Fictional demo entry',
  qualification: 'Fictional demo entry',
  about_yourself: 'Fictional demo profile text.',
  hobbies: 'Fictional demo entry',
  spouse_preferences: 'Fictional demo entry',
  parents_view: 'Fictional demo entry',
  member_remarks: notes,
  member_its: Number(id.slice(2)) + 100000,
  candidate_date_created: `2026-12-${24 - index}`,
  questionnaires: [],
  matchmaking: index === 3 ? [{
    matchmaking_id: 101, from_candidate_its: 24015, from_member_its: 71002,
    to_candidate_its: 24016, to_member_its: 71001,
    matchmaking_status: 'Demo status', date_created: '2026-12-18',
  }] : [],
  }
})

export const initialMembers = [
  ['Sana Ali', 'Counselor', true], ['Omar Khan', 'Counselor', true],
  ['Sakina M.', 'Mudaresat', true], ['Amina S.', 'Admin', true],
]

export const navFor = role => [
  { id: 'dashboard', label: 'Overview' },
  { id: 'register', label: 'Register candidate' },
  ...(role === 'Mudaresat' ? [{ id: 'candidates', label: 'My registrations' }] : []),
  ...(role === 'Counselor' ? [
    { id: 'candidates', label: 'My assigned candidates' },
    { id: 'search', label: 'Search candidates' },
    { id: 'members', label: 'Member directory' },
  ] : []),
  ...(role === 'Admin' || role === 'Super Admin' ? [
    { id: 'candidates', label: 'All candidates' },
    { id: 'approvals', label: 'Review registrations' },
    { id: 'members', label: 'Member directory' },
    { id: 'manage', label: 'Manage members' },
  ] : []),
  ...(role === 'Super Admin' ? [{ id: 'reports', label: 'Reports' }] : []),
]

export const displayName = role => role === 'Mudaresat' ? 'Sakina M.' : role === 'Counselor' ? 'Sana Ali' : role
export const candidateName = candidate => candidate.name_en || candidate.name_ar || 'Unnamed candidate'
export const candidatePlace = candidate => candidate.watan || candidate.address || 'Not provided'
export const canEditCandidate = (role, candidate) => role === 'Admin' || role === 'Super Admin'
  || role === 'Mudaresat' && candidate?.registeredBy === 'Mudaresat'
  || role === 'Counselor' && candidate?.counselor === 'Sana Ali'
export const canWorkCandidate = (role, candidate) => role !== 'Mudaresat'
  && (role !== 'Counselor' || candidate?.counselor === 'Sana Ali')
