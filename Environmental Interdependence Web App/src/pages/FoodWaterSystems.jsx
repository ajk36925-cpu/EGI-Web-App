import Hero from "../components/Hero";
import PageShell from "../components/PageShell";
import TagRow from "../components/TagRow";
import MediaBlock from "../components/MediaBlock";
import QuizCard from "../components/QuizCard";

export default function FoodWaterSystems(){
  return (
    <PageShell routeKey="foodwater" title="Food & Water Systems">
      <Hero
        title="Food & Water Systems"
        subtitle="Watersheds connect land to rivers and coasts, and food networks connect climate shocks to prices and nutrition worldwide."
      />

      <TagRow tags={["Watersheds","Agriculture","Runoff","Food Security","Nutrient Cycles"]} />

      <div className="card-soft p-4 p-lg-5 reveal">
        <h3 className="h4 fw-bold mb-3">Water is the quiet connector</h3>
        <p>Food and water systems are powerful examples of environmental interdependence. Watersheds connect land to streams, rivers, and coastal waters, carrying nutrients, sediments, and pollutants downstream. At the same time, food networks connect farmers, processors, distributors, retailers, and consumers across continents. A drought in one agricultural region can raise global grain prices. Excess fertilizer applied upstream can contribute to harmful algal blooms downstream. These connections demonstrate that what happens on one field or in one watershed can shape food security, water quality, and public health far beyond its origin.</p>

        <p>Watersheds function as living infrastructure. Rainfall that lands on farms, neighborhoods, and forests flows toward shared rivers and reservoirs. Along the way, it can pick up nitrogen, phosphorus, pesticides, and other contaminants. When nutrient runoff accumulates in rivers and eventually reaches coastal waters, it can fuel oxygen-depleting “dead zones” that harm fisheries and local economies. Climate change intensifies this cycle by increasing the frequency of heavy rainfall events, which accelerate runoff and nutrient transport. In parallel, climate shocks such as heat waves and drought reduce crop yields, disrupt trade, and strain household food budgets worldwide.</p>

        <p>To make interdependence measurable, it helps to trace a clear chain of cause and effect. Consider a local example: the Delaware River watershed, which supplies drinking water to millions of people in Pennsylvania, New Jersey, New York, and Delaware. Agricultural runoff and urban stormwater entering tributaries can increase nutrient loads in the river. Those nutrients can travel downstream into the Delaware Bay, affecting aquatic ecosystems and fisheries. Now connect that to a global example: fertilizer used on regional crops may rely on globally traded inputs such as potash or natural gas-based nitrogen. If global fertilizer prices rise due to geopolitical conflict or energy shortages, farmers may alter application rates, potentially affecting yields and nutrient runoff patterns. Meanwhile, grain grown in the region may be exported or compete with imported commodities, tying local production to global markets.</p>

        <p>Food and water systems reveal how environmental conditions, economic forces, and public policy interact. Irrigation withdrawals can lower river levels, affecting ecosystems and drinking water supplies. Floodplain development can increase flood risk downstream. International trade agreements influence which crops are grown and where. By identifying measurable indicators such as nutrient concentrations, crop yields, food prices, reservoir levels, and trade volumes communities can better understand how local actions link to global outcomes.</p>

        <p>Interdependence becomes clearer when each link in the chain is visible and supported by evidence. When we track water from field to faucet and food from farm to table, we see that resilience depends on coordinated stewardship across scales.</p>
      </div>

      <MediaBlock title="TED Talk Video" />
      <div className="my-4" />
      <QuizCard routeKey="foodwater" />
    </PageShell>
  );
}
