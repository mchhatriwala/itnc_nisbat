import SchemaFields from '../components/SchemaFields'

export default function RegisterCandidate({ role, step, setStep, draft, setDraft, onLookup, onSubmit }) {
  const title = step === 1 ? 'Find candidate' : step === 2 ? 'Complete details' : 'Review registration'
  const description = step === 1 ? 'Enter the ITS ID to load a fictional demo record.' : step === 2 ? 'Check the fetched mumin details and add candidate information.' : 'Review the mumin and candidate fields before submitting.'
  return <>
    <div className="page-head"><p className="eyebrow">NEW REGISTRATION · STEP {step} OF 3</p><h1>{title}</h1><p className="sub">{description}</p></div>
    <div className="step-line" aria-label={`Step ${step} of 3`}>{['ITS lookup', 'Details', 'Review'].map((label, index) => <span key={label} className={step >= index + 1 ? 'current' : ''}>{index + 1}. {label}</span>)}</div>
    {step === 1 ? <section className="form-section"><h2>ITS ID lookup</h2><p className="form-help">Demo mode · lookup does not contact ITS and uses fictional profile values.</p>
      <div className="lookup-row"><label className="field">ITS ID<input value={draft.its} placeholder="e.g. 100482" onChange={e => setDraft({ ...draft, its: e.target.value })}/></label><button className="primary" onClick={onLookup}>Fetch demo details</button></div>
    </section> : step === 2 ? <section className="form-section"><h2>Fetched mumin and candidate details</h2><p className="demo-strip">Fictional demo values · Gender is stored as BIT; its display mapping is not defined. Status options are not assumed.</p>
      <SchemaFields value={draft} onChange={setDraft} editing role={role}/><div className="form-actions"><button className="secondary" onClick={() => setStep(1)}>Back</button><button className="primary" onClick={() => setStep(3)}>Review details</button></div>
    </section> : <section className="form-section"><h2>Registration summary</h2><p className="demo-strip">All populated values are fictional demo data.</p><SchemaFields value={draft} onChange={setDraft} editing={false} role={role}/>
      <div className="form-actions"><button className="secondary" onClick={() => setStep(2)}>Back to edit</button><button className="primary" onClick={onSubmit}>Submit for review</button></div>
    </section>}
  </>
}
