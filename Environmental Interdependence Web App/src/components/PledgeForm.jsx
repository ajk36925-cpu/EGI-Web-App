import { useMemo, useState } from "react";
import { loadState, updateState, uid } from "../utils/storage";

export default function PledgeForm(){
  const [form, setForm] = useState({ name:"", email:"", focus:"", message:"" });
  const [status, setStatus] = useState(null);
  const pledges = useMemo(() => loadState().pledges, []);

  const submit = (e) => {
    e.preventDefault();
    setStatus(null);

    if(!form.name || !form.email || !form.focus){
      setStatus({ type:"danger", text:"Please fill out name, email, and focus area." });
      return;
    }

    const entry = { id: uid("pledge"), ...form, createdAt: new Date().toISOString() };
    updateState(s => ({ ...s, pledges: [entry, ...s.pledges].slice(0, 50) }));
    setForm({ name:"", email:"", focus:"", message:"" });
    setStatus({ type:"success", text:"Thanks! Your pledge was saved locally in this browser." });
  };

  return (
    <div className="card-soft p-4 reveal">
      <h3 className="h5 fw-bold mb-2">Interdependence Pledge</h3>
      <form className="row g-3" onSubmit={submit}>
        <div className="col-md-6">
          <label className="form-label">Name</label>
          <input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input className="form-control" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="col-12">
          <label className="form-label">My focus area</label>
          <select className="form-select" value={form.focus} onChange={e => setForm({ ...form, focus: e.target.value })}>
            <option value="">Choose one…</option>
            <option value="Reduce plastic & waste">Reduce plastic & waste</option>
            <option value="Food choices & supply chains">Food choices & supply chains</option>
            <option value="Energy & transportation">Energy & transportation</option>
            <option value="Water conservation">Water conservation</option>
            <option value="Nature & biodiversity">Nature & biodiversity</option>
          </select>
        </div>
        <div className="col-12">
          <label className="form-label">Message (optional)</label>
          <textarea className="form-control" rows="3" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
        </div>
        <div className="col-12 d-flex gap-2 align-items-center">
          <button className="btn btn-earth" type="submit">Submit pledge</button>
          {status && <span className={`alert mb-0 py-2 alert-${status.type}`}>{status.text}</span>}
        </div>
      </form>

      <hr className="my-4" />
      <h4 className="h6 fw-bold mb-2">Recent pledges</h4>
      <div className="vstack gap-2">
        {pledges.slice(0, 3).map(p => (
          <div key={p.id} className="card-soft p-3" style={{ boxShadow:"none" }}>
            <div className="fw-semibold">{p.name} <span className="text-muted fw-normal">({p.focus})</span></div>
            {p.message && <div className="small-muted">{p.message}</div>}
          </div>
        ))}
        {pledges.length === 0 && <div className="text-muted">No pledges yet.</div>}
      </div>
    </div>
  );
}
