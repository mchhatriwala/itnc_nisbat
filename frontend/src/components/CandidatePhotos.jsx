export default function CandidatePhotos({ value, onChange, editing }) {
  const setFile = (key, event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (value[key]?.startsWith('blob:')) URL.revokeObjectURL(value[key])
    onChange({ ...value, [key]: URL.createObjectURL(file) })
    event.target.value = ''
  }
  return <section className="photo-section" aria-label="Candidate photos">
    <h3>Candidate photos</h3>
    <p className="form-help">Candidate images only. Filenames shown are target names; demo uploads stay local and are not saved, renamed, or fetched from ITS.</p>
    <div className="photo-grid">
      <div className="photo-slot">
        <div className="photo-preview">{value.itsPhoto ? <img src={value.itsPhoto} alt="ITS candidate photo preview" /> : <span aria-hidden="true">{String(value.name_en || 'ITS').slice(0, 1).toUpperCase()}</span>}</div>
        <strong>ITS photo</strong><small>{value.its || 'ITSId'}.png · fetched by ITS integration</small>
        {!value.itsPhoto && <small className="photo-state">Preview unavailable in demo</small>}
      </div>
      <div className="photo-slot">
        <div className="photo-preview">{value.mainPhoto ? <img src={value.mainPhoto} alt="Uploaded main candidate photo preview" /> : <span aria-hidden="true">Main</span>}</div>
        <strong>Main photo</strong><small>{value.its || 'ITSId'}_main.png</small>
        {editing && <label className="field photo-upload">Choose main photo<input type="file" accept="image/*" onChange={e => setFile('mainPhoto', e)} /></label>}
      </div>
      <div className="photo-slot">
        <div className="photo-preview photo-preview-full">{value.fullPhoto ? <img src={value.fullPhoto} alt="Uploaded full candidate photo preview" /> : <span aria-hidden="true">Full</span>}</div>
        <strong>Full photo</strong><small>{value.its || 'ITSId'}_full.png</small>
        {editing && <label className="field photo-upload">Choose full photo<input type="file" accept="image/*" onChange={e => setFile('fullPhoto', e)} /></label>}
      </div>
    </div>
  </section>
}
