import Hero from "../components/Hero";
import PageShell from "../components/PageShell";
import TagRow from "../components/TagRow";
import KpiRow from "../components/KpiRow";
import MediaBlock from "../components/MediaBlock";
import InterdependenceMap from "../components/InterdependenceMap";
import QuizCard from "../components/QuizCard";

export default function Home(){
  return (
    <PageShell routeKey="home" title="Home">
      <Hero
        title="Environmental Global Interdependence"
        subtitle="How air, oceans, biodiversity, and supply chains connect communities, why it matters, and what coordinated action looks like."
      />

      <TagRow tags={["Systems Thinking","Climate","Oceans","Biodiversity","Supply Chains","Public Health"]} />

      <div className="card-soft p-4 p-lg-5 reveal">
        <h3 className="h4 fw-bold mb-3">A planet of connected systems</h3>
        <p>Environmental global interdependence is the idea that nature and human systems are linked across borders, so environmental decisions in one place create ripple effects elsewhere. In practice, the air you breathe is part of a shared atmosphere; the water you drink is connected to a watershed; the food you buy is tied to farms, fisheries, and transport networks; and the products you use are shaped by extraction, manufacturing, and waste pathways that often span continents. When those flows changethrough pollution, land conversion, overfishing, or climate driven hazards, the impacts do not stay local. They propagate through ecosystems and through economies at the same time.</p>

<p>A useful way to understand it is to treat it like a network made of nodes and flows. Nodes include communities, habitats, and industries. Flows include energy, carbon, nutrients, money, products, and information. If a flow accelerates or collapses, feedback loops can amplify the change. For example, warming can increase wildfire risk; smoke can increase respiratory illness; illness can reduce school attendance and labor productivity; productivity shifts can reduce household stability; and reduced stability can lower capacity to adapt. That chain crosses sectors and often crosses political boundaries, which is why systems thinking is a core skill for environmental problem-solving.</p>

<p>Interdependence is not only about shared risk it also creates shared opportunity. When regions coordinate, they can reduce costs and increase effectiveness. Shared monitoring networks improve early warning. Shared standards can prevent “pollution leakage,” where harm is simply exported to another community. Technology collaboration can reduce the cost of clean energy and low-waste materials. And transparent supply chains can make it harder for environmental damage to hide behind distance. In short, interdependence means you can’t solve complex environmental issues with isolated actions alone; you need compatible actions that add up across places and over time.</p>

        <KpiRow />
      </div>

      <InterdependenceMap />
      <MediaBlock title="TED Talk Video" />
      <div className="my-4" />
      <QuizCard routeKey="home" />
    </PageShell>
  );
}
