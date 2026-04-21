import { useMemo, useState } from "react";
import Hero from "../components/Hero";
import PageShell from "../components/PageShell";
import TagRow from "../components/TagRow";
import QuizCard from "../components/QuizCard";
import PledgeForm from "../components/PledgeForm";
import MediaBlock from "../components/MediaBlock";
import { loadState, resetState } from "../utils/storage";

function ProgressDashboard(){
  const [tick, setTick] = useState(0);
  const state = useMemo(() => loadState(), [tick]);

  const pages = [
    ["home","Home"],
    ["climate","Climate Connections"],
    ["oceans","Oceans & Plastics"],
    ["biodiversity","Biodiversity & Supply Chains"],
    ["foodwater","Food & Water Systems"],
    ["energyair","Energy & Air Quality"],
    ["casestudies","Case Studies"],
    ["takeaction","Take Action"],
  ];

  const completed = pages.filter(([k]) => state.pageCompletions?.[k]).length;
  const quizCorrect = pages.filter(([k]) => state.quizResults?.[k]?.correct).length;
  const pledges = state.pledges?.length ?? 0;

  return (
    <div className="card-soft p-4 reveal">
      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
        <div>
          <h3 className="h5 fw-bold mb-1">Your Progress (Saved Locally)</h3>
          <p className="small-muted mb-0">
            This dashboard reads from localStorage and should updated instantly.
          </p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <button className="btn btn-outline-dark" onClick={() => { resetState(); setTick(t => t+1); }}>
            Reset local data
          </button>
          <button className="btn btn-earth" onClick={() => setTick(t => t+1)}>
            Refresh dashboard
          </button>
        </div>
      </div>

      <div className="row g-3 mt-2">
        <div className="col-md-4">
          <div className="card-soft p-3" style={{ boxShadow:"none" }}>
            <div className="kpi">{completed}/8</div>
            <div className="small-muted">Pages visited</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card-soft p-3" style={{ boxShadow:"none" }}>
            <div className="kpi">{quizCorrect}/8</div>
            <div className="small-muted">Quizzes correct</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card-soft p-3" style={{ boxShadow:"none" }}>
            <div className="kpi">{pledges}</div>
            <div className="small-muted">Pledges saved</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TakeAction(){
  return (
    <PageShell routeKey="takeaction" title="Take Action">
      <Hero
        title="Take Action"
        subtitle="Turn interdependence into leverage: choose actions that reduce harm across connected systems, then track progress."
      />

      <TagRow tags={["Leverage Points","Behavior Change","Community Action","Policy & Innovation","Reflection"]} />

      <div className="card-soft p-4 p-lg-5 reveal">
        <h3 className="h4 fw-bold mb-3">Action that matches the system</h3>
        <p>A pledge becomes powerful when it is tied to systems, not just single habits. Instead of asking, “What small action can I take?” ask, “Where does this action connect?” For example, committing to reduce food waste at home is not only about saving money. It reduces demand for agricultural expansion, lowers water withdrawals, decreases fertilizer runoff, cuts transportation emissions, and limits methane from landfills. One decision shifts pressure across land, water, energy, and climate systems simultaneously. That is the essence of leverage.</p>

        <p>The same logic applies to energy and transportation choices. Pledging to use public transit, carpool, bike, or transition to an electric vehicle reduces tailpipe emissions in your neighborhood. But it also lowers regional air pollution, decreases fossil fuel demand, and reduces cumulative greenhouse gases in the global atmosphere. Cleaner air improves public health locally. Lower emissions reduce long-term climate risk globally. The benefits compound because the systems are connected.</p>

        <p>Strong pledges are also measurable. Instead of vague intentions, define specific commitments: reduce household food waste by 50 percent, switch to renewable electricity, cut single-use plastics, or support one habitat restoration effort per year. Tracking progress makes interdependence visible. When you measure pounds of waste avoided, miles not driven, or energy saved, you can connect those numbers to water conserved, emissions reduced, or ecosystems protected.</p>

        <p>Finally, pledges grow stronger when they move beyond the individual. Share your commitment. Advocate for school, workplace, or community policies that multiply impact. Support businesses that design for reuse and sustainability. Vote for infrastructure investments that improve watershed health, clean energy access, and equitable transit. Systems change accelerates when personal choices align with institutional action.</p>
        <p className="mb-0">
          <b>Make a Pledge!</b>
          <hr></hr>
          Next, personalize the pledge options to match the pledge you want to commit to! In the message, maybe add a short reflection: what you chose, why, what evidence supports it,
          and how you’ll measure whether it worked.
        </p>
      </div>

      <MediaBlock title="TED Talk Video" />
      <div className="my-4" />
      <ProgressDashboard />
      <div className="my-4" />
      <QuizCard routeKey="takeaction" />
      <div className="my-4" />
      <PledgeForm />
    </PageShell>
  );
}
