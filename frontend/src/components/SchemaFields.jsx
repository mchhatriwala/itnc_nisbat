import CandidatePhotos from './CandidatePhotos'

export default function SchemaFields({ value, onChange, editing, role }) {
  const set = (key, next) => onChange({ ...value, [key]: next })
  const input = (label, key, type = 'text') => <label className="field" key={key}>{label}<input type={type} value={value[key] ?? ''} readOnly={!editing || ['its', 'date_created', 'last_synced_at', 'member_its', 'candidate_date_created'].includes(key)} onChange={e => set(key, e.target.value)} /></label>
  const area = (label, key) => <label className="field" key={key}>{label}<textarea value={value[key] ?? ''} readOnly={!editing} onChange={e => set(key, e.target.value)} rows="2" /></label>

  return <>
    <CandidatePhotos value={value} onChange={onChange} editing={editing} />
    <div className="schema-groups">
      <details open><summary>ITS and personal details</summary><div className="form-grid">
        {input('ITS ID', 'its', 'number')}{input('English name', 'name_en')}{input('Arabic name', 'name_ar')}{input('Age', 'age', 'number')}
        <label className="field">Gender (BIT)<input value={value.gender == null ? 'Not mapped' : `Raw BIT value: ${value.gender}`} readOnly /></label>
        {input('Height', 'height', 'number')}{input('Marital status', 'marital_status')}{input('Jamaat name', 'jamaat')}{input('Jamaat ID', 'jamaat_id', 'number')}
        {input('Branch', 'branch')}{input('Darajah', 'darajah', 'number')}{input('Mother’s name', 'mother_name')}{input('Watan / location', 'watan')}{input('Address', 'address')}
      </div></details>
      <details><summary>Contact and record dates</summary><div className="form-grid">
        {input('Phone', 'phone')}{input('Email', 'email', 'email')}{input('WhatsApp', 'whatsapp')}{input('Mumin record created', 'date_created')}{input('Last synced from ITS', 'last_synced_at')}
      </div></details>
      <details><summary>Candidate information</summary><div className="form-grid">
        {role !== 'Mudaresat' && input('Registering member ITS ID', 'member_its', 'number')}{input('Candidate record created', 'candidate_date_created')}
        {area('Qualification', 'qualification')}{area('About yourself', 'about_yourself')}{area('Hobbies', 'hobbies')}
        {area('Spouse preferences', 'spouse_preferences')}{area('Parents’ view', 'parents_view')}{role !== 'Mudaresat' && area('Member remarks', 'member_remarks')}
      </div></details>
    </div>
  </>
}
