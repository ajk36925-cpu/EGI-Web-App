export default function KpiRow(){
  return (
    <div className="row g-3 my-3">
      <div className="col-md-4">
        <div className="card-soft p-3 reveal h-100">
          <div className="kpi" data-count="195">195</div>
          <div className="small-muted">Countries sharing one atmosphere and ocean system</div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card-soft p-3 reveal h-100">
          <div className="kpi" data-count="70">71</div>
          <div className="small-muted">Percent of Earth covered by ocean</div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card-soft p-3 reveal h-100">
          <div className="kpi" data-count="8.0">8.2</div>
          <div className="small-muted">Billion people supported by ecosystem services and stable climate</div>
        </div>
      </div>
    </div>
  );
}
