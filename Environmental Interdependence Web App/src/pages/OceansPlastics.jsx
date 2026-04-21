import Hero from "../components/Hero";
import PageShell from "../components/PageShell";
import TagRow from "../components/TagRow";
import MediaBlock from "../components/MediaBlock";
import QuizCard from "../components/QuizCard";

export default function OceansPlastics(){
  return (
    <PageShell routeKey="oceans" title="Oceans & Plastics">
      <Hero
        title="Oceans & Plastics"
        subtitle="One ocean, many coastlines. Currents connect ecosystems and economies—plastic leakage becomes a shared challenge."
      />

      <TagRow tags={["Currents","Fisheries","Coasts","Waste Systems","Product Design"]} />

      <div className="card-soft p-4 p-lg-5 reveal">
        <h3 className="h4 fw-bold mb-3">From a street to the sea: the global pathway</h3>
        <p>Plastic pollution is one of the clearest examples of environmental interdependence. What begins as a discarded bottle on a neighborhood sidewalk can eventually travel through storm drains, streams, and rivers before reaching the ocean. Rainfall washes lightweight debris into gutters. From there, it moves through municipal drainage systems into local waterways that feed larger rivers. Those rivers act as highways, carrying plastic waste across cities, states, and even national borders before depositing it into coastal waters. A single piece of litter dropped on a street corner can therefore become part of a global marine problem.</p>

    <p>Once plastics enter the ocean, they rarely stay in one place. Ocean currents distribute floating debris across vast distances, concentrating it in gyres or scattering it along coastlines thousands of miles away. Larger plastics break down into microplastics, which are ingested by fish, seabirds, and other marine life. These particles move up the food chain, eventually reaching human consumers. In this way, plastic pollution is not simply a coastal issue; it is a systemic challenge that connects urban infrastructure, consumer behavior, global trade, and marine ecosystems.</p>

    <p>The pathway from street to sea reveals how interconnected waste systems truly are. Packaging decisions made by manufacturers influence the volume and type of waste entering communities. Municipal waste management capacity determines how much material is captured or lost. Regional watershed conditions affect how quickly debris travels. Ocean circulation patterns dictate where pollution accumulates. Each stage of this pathway is linked, meaning weaknesses in one part of the system can amplify impacts elsewhere.</p>

    <p>Strong solutions recognize this interdependence. Effective strategies combine local capture efforts such as storm drain filters, community cleanups, and waste audits with regional coordination through watershed planning and improved port reception facilities. At the same time, global product redesign plays a critical role. Reusable packaging systems, standardized materials, and extended producer responsibility programs reduce the likelihood that plastic becomes waste in the first place. Designing products for durability and circular reuse interrupts the pathway before leakage occurs.</p>

    <p>Interdependence becomes visible when improvements in one place create benefits far beyond that location. When a city reduces plastic leakage into its waterways, downstream communities experience cleaner rivers and beaches. When companies redesign packaging to eliminate unnecessary plastic, waste burdens decline across multiple countries. The journey from street to sea demonstrates that plastic pollution is not isolated, it is shared. Addressing it requires cooperation across neighborhoods, industries, regions, and nations to protect the oceans that connect us all.</p>
      </div>

      <MediaBlock title="TED Talk Video" />
      <div className="my-4" />
      <QuizCard routeKey="oceans" />
    </PageShell>
  );
}
