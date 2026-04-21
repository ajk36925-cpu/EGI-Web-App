import Hero from "../components/Hero";
import PageShell from "../components/PageShell";
import TagRow from "../components/TagRow";
import MediaBlock from "../components/MediaBlock";
import QuizCard from "../components/QuizCard";

export default function ClimateConnections(){
  return (
    <PageShell routeKey="climate" title="Climate Connections">
      <Hero
        title="Climate Connections"
        subtitle="Heat and carbon move globally. Climate hazards become shared economic and ecological stress through feedback loops and trade."
      />

      <TagRow tags={["Greenhouse Gases","Feedback Loops","Hazards","Resilience","Trade Impacts"]} />

      <div className="card-soft p-4 p-lg-5 reveal">
        <h3 className="h4 fw-bold mb-3">Why climate is the definition of interdependence</h3>
        <p>Climate is perhaps the clearest and most powerful example of global interdependence because it operates as a single, shared system that connects every region, ecosystem, and society on Earth. The atmosphere does not recognize national borders, political ideologies, or economic divisions. When greenhouse gases are released in one country, they mix throughout the global atmosphere, influencing temperatures, weather patterns, and sea levels worldwide. This shared atmospheric system means that no nation acts in isolation. Emissions from power plants, vehicles, agriculture, and industry in one region can intensify droughts, floods, wildfires, or hurricanes in another. Climate, by its very nature, demonstrates that environmental cause and effect are distributed across space and time.</p>

<p>Climate interdependence also operates through physical systems that are deeply interconnected. Oceans absorb much of the excess heat and carbon dioxide produced by human activity, but warming oceans contribute to stronger storms, coral bleaching, and shifts in marine ecosystems. Melting polar ice raises global sea levels, threatening coastal communities thousands of miles away from the Arctic or Antarctic. Changes in one part of the Earth system create cascading effects in others. These feedback loops, such as thawing permafrost releasing methane, which accelerates warming show how tightly linked natural processes are. Climate is not a collection of isolated weather events; it is a dynamic, interconnected network.</p>

<p>Beyond environmental systems, climate reveals economic and social interdependence. Global supply chains rely on predictable weather for agriculture, transportation, and manufacturing. A drought in one major agricultural region can raise food prices internationally. Flooding that disrupts a major port can slow trade across continents. Climate-related disasters strain insurance markets, public health systems, and infrastructure far beyond the immediate impact zone. Migration patterns may shift as communities adapt to sea-level rise or prolonged heat, affecting housing, labor markets, and political systems elsewhere. These ripple effects demonstrate that climate stability underpins global economic stability.</p>

<p>Most importantly, climate defines interdependence because solutions require collective action. No single country can stabilize the climate alone. International agreements, shared technological innovation, climate finance, and coordinated adaptation strategies are essential. Renewable energy adoption in one region can reduce global emissions; forest conservation in another can protect a global carbon sink. Climate action becomes a shared responsibility because the benefits and the risks are shared.</p>

<p>In this way, climate is not just an environmental issue; it is a living illustration of interdependence. It connects ecosystems, economies, and communities into one global system where actions in one place inevitably shape outcomes everywhere.</p>
      </div>

      <MediaBlock title="TED Talk Video" />
      <div className="my-4" />
      <QuizCard routeKey="climate" />
    </PageShell>
  );
}
