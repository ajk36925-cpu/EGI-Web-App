import Hero from "../components/Hero";
import PageShell from "../components/PageShell";
import TagRow from "../components/TagRow";
import MediaBlock from "../components/MediaBlock";
import QuizCard from "../components/QuizCard";

export default function EnergyAirQuality(){
  return (
    <PageShell routeKey="energyair" title="Energy & Air Quality">
      <Hero
        title="Energy & Air Quality"
        subtitle="Energy choices shape air pollution and climate. Grids and markets connect regions cleaner systems create shared benefits."
      />

      <TagRow tags={["Power Grids","Transportation","Air Pollution","Innovation","Public Health"]} />

      <div className="card-soft p-4 p-lg-5 reveal">
        <h3 className="h4 fw-bold mb-3">Shared air, shared outcomes</h3>
        <p>Energy systems are deeply intertwined with air quality and climate stability. The way electricity is generated, distributed, and consumed determines not only greenhouse gas emissions but also the concentration of pollutants such as particulate matter, nitrogen oxides, and sulfur dioxide. Fossil fuel combustion in power plants and vehicles releases emissions that contribute to smog, respiratory illness, and long-term climate change. Because air moves freely across state and national borders, pollution produced in one region can degrade air quality in another. In this way, energy choices are never purely local, they shape shared atmospheric conditions.</p>

        <p>Modern power grids and energy markets reinforce this interdependence. Electricity flows across transmission lines that connect multiple states and regions. When one area generates surplus power, it can export electricity to neighboring communities. Likewise, when demand spikes or a plant goes offline, other regions may compensate. These interconnections improve efficiency and resilience, but they also mean that disruptions can cascade. A heat wave that strains one region’s grid can ripple outward, affecting reliability elsewhere. Similarly, a shift toward cleaner generation in one market can reduce overall emissions across the broader grid, delivering shared health and climate benefits.</p>

        <p>Cleaner energy systems create measurable co-benefits. Replacing coal-fired power with wind, solar, hydro, or nuclear generation reduces both carbon dioxide emissions and harmful air pollutants. Improved air quality lowers rates of asthma, heart disease, and premature death, particularly in communities located near major highways or industrial facilities. Investments in clean energy therefore function as public health interventions as well as climate strategies. The benefits often extend beyond the communities that fund them, demonstrating how interconnected energy systems amplify positive change.</p>

        <p>Reliability and sustainability must be designed together. A strong interdependence framework acknowledges tradeoffs among reliability, cost, equity, and emissions. Grid interconnections can enhance reliability by diversifying energy sources across geography. However, dependence on distant generation also introduces vulnerability if transmission lines fail or extreme weather disrupts supply. To balance these risks, energy planners pair clean generation with storage technologies, demand response programs, and smart grid infrastructure. Battery storage can smooth fluctuations from wind and solar power. Demand response systems can reduce consumption during peak periods. Advanced forecasting and grid management tools help operators maintain stability while integrating low-carbon resources.</p>

        <p>Ultimately, energy and air quality illustrate interdependence at multiple scales. Local fuel choices influence regional health outcomes. Regional grids shape national emissions trajectories. National policies contribute to global climate stability. Designing systems that prioritize both reliability and sustainability ensures that cleaner energy not only reduces pollution but also strengthens the shared networks on which communities depend.</p>
      </div>

      <MediaBlock title="TED Talk Video" />
      <div className="my-4" />
      <QuizCard routeKey="energyair" />
    </PageShell>
  );
}
