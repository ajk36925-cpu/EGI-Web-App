import Hero from "../components/Hero";
import PageShell from "../components/PageShell";
import TagRow from "../components/TagRow";
import MediaBlock from "../components/MediaBlock";
import QuizCard from "../components/QuizCard";

export default function BiodiversitySupplyChains(){
  return (
    <PageShell routeKey="biodiversity" title="Biodiversity & Supply Chains">
      <Hero
        title="Biodiversity & Supply Chains"
        subtitle="Nature is infrastructure. Products often hide ecological impacts far away—traceability and standards reveal connections."
      />

      <TagRow tags={["Ecosystem Services","Deforestation","Traceability","Regenerative Practices","Equity"]} />

      <div className="card-soft p-4 p-lg-5 reveal">
        <h3 className="h4 fw-bold mb-3">The ecosystems behind everyday products</h3>
        <p>Nature is infrastructure. Forests regulate rainfall and store carbon. Wetlands filter water and buffer floods. Pollinators sustain crops. Healthy soils cycle nutrients that support food production. Yet modern supply chains often treat these living systems as invisible inputs rather than foundational assets. The products people purchase every day coffee, paper, smartphones, beef, cotton, palm oil are connected to ecosystems that may be thousands of miles away. Biodiversity underpins these goods, but its loss is frequently hidden behind price tags and packaging.</p>

        <p>Products often conceal ecological impacts far from the point of sale. Timber may come from forests facing deforestation. Cocoa may be grown in regions where habitat fragmentation threatens species survival. Seafood may originate in waters stressed by overfishing. Minerals used in electronics may be extracted from landscapes experiencing soil erosion and water contamination. Without transparency, consumers rarely see the ecological costs embedded in global trade. Traceability systems and sustainability standards help reveal these connections. Certification programs, satellite monitoring, supplier audits, and digital tracking tools make it possible to follow materials from origin to market, exposing risks to ecosystems and encouraging responsible sourcing.</p>

        <p>The ecosystems behind everyday products are not isolated; they are interdependent. Deforestation in one region can alter rainfall patterns elsewhere. Biodiversity loss can reduce ecosystem resilience, making agricultural systems more vulnerable to pests and climate extremes. When a supply chain disrupts one habitat, ripple effects may travel through food webs and across borders. Pollinator declines in one country can affect crop yields in another. Fisheries collapse can destabilize coastal economies that rely on export markets. Biodiversity, like climate, connects local decisions to global outcomes.</p>

        <p>A strong biodiversity project therefore asks critical questions: Who benefits from resource extraction? Who absorbs the environmental and social costs? How can procurement policies, corporate standards, and government regulations reduce unequal harm? Responsible sourcing commitments, living wage standards, land rights protections, and community-led conservation initiatives can help shift supply chains toward greater equity. By making ecological connections visible and centering justice, biodiversity protection becomes not only an environmental priority but also a social responsibility shared across the global marketplace.</p>
        <h4 className="h5 fw-bold mt-4">A fairness lens</h4>
        <p>
          A fairness lens is essential when examining biodiversity and supply chains. Environmental interdependence is also about justice. Communities located near extraction sites, plantations, processing facilities, and ports often bear disproportionate environmental burdens. They may experience deforestation, air and water pollution, land dispossession, or unsafe labor conditions while distant consumers receive the benefits of finished products. Economic gains are frequently unevenly distributed, while ecological degradation remains local.
        </p>
      </div>

      <MediaBlock title="Biodiversity Video (Placeholder)" />
      <div className="my-4" />
      <QuizCard routeKey="biodiversity" />
    </PageShell>
  );
}
