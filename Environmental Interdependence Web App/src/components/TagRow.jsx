export default function TagRow({ tags=[] }){
  return (
    <div className="d-flex flex-wrap gap-2 mb-3">
      {tags.map(t => <span key={t} className="badge badge-tag rounded-pill px-3 py-2">{t}</span>)}
    </div>
  );
}
