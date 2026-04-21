import Hero from "../components/Hero";
import PageShell from "../components/PageShell";
import TagRow from "../components/TagRow";
import MediaBlock from "../components/MediaBlock";
import QuizCard from "../components/QuizCard";

export default function CaseStudies(){
  return (
    <PageShell routeKey="casestudies" title="Case Studies">
      <Hero
        title="Case Studies"
        subtitle="Real-world examples where environmental changes ripple through health, infrastructure, and global trade."
      />

      <TagRow tags={["Urban Flooding","Climate Change Adaptation","Environmental Justice","Green Infrastructure","Social Vulnerability"]} />

      <div className="card-soft p-4 p-lg-5 reveal">
        <a href="https://cpree.princeton.edu/news/2024/case-study-reveals-connection-between-flood-vulnerability-and-green-spaces"><h3 className="h4 fw-bold mb-3">Connection between Flood Vulnerability and Green Spaces</h3></a>
        <p>Flooding is one of the most frequent and destructive natural disasters in the United States, and climate change is increasing the vulnerability of urban areas. A Philadelphia-based case study conducted by Princeton researcher Sina Razzaghi Asl examines how flood risk intersects with the availability of green space in urban communities.</p>

<p>Green spaces, including parks, forests, and vegetated areas truly help reduce flooding by absorbing rainfall and limiting stormwater runoff. As cities continue to grow, concerns have risen about unequal access to green infrastructure, particularly in vulnerable communities. Using data from the National Risk Index (NRI), U.S. Geological Survey (USGS), Web Soil Survey (WSS), and the American Community Survey (ACS), Razzaghi Asl analyzed census block groups across eight townships and boroughs in the Philadelphia metropolitan area to explore the relationship between flood vulnerability and green space density.</p>

<p>The study developed two indices using ArcGIS Pro: a social vulnerability index based on established flood-related indicators, and a geophysical vulnerability index incorporating soil type, drainage patterns, topography, and elevation. These were combined to generate an overall flood vulnerability score for each census block group.</p>

<p>Results showed that areas such as Plymouth, Norriton, and Lower Merion face high flood risk due largely to geophysical factors, despite having relatively high incomes and property values. The findings suggest that environmental conditions, such as low soil filtration and high drainage density can intensify flood exposure even in well-resourced communities.</p>

<p>Spatial clustering analysis also identified “High-Low” areas neighborhoods with high flood vulnerability and limited green space, primarily in dense urban locations like Norristown. These communities had poverty rates nearly 25% higher than lower risk areas and larger populations of residents aged 65 and older. Black and Asian residents were disproportionately represented in these vulnerable zones, and elevated flood risk persisted even in higher-income minority communities.</p>
<p>The study highlights how historical underinvestment, dense development, and limited access to green space contribute to unequal flood exposure. It emphasizes the need for targeted, integrated flood management strategies that prioritize urban areas facing both environmental and social vulnerabilities.</p>
        <h4 className="h5 fw-bold mt-4">Source Information</h4>
        <p>
          The paper, “Green spaces and flood vulnerability in urbanising regions: a case study in the Philadelphia metropolitan area,” was published in Environmental Hazards on October 9, 2024, and supported by Temple University’s Department of Geography, Environment, and Urban Studies and the Public Policy Lab.
        </p>
      </div>

      <MediaBlock title="TED Talk Video" />
      <div className="my-4" />
      <QuizCard routeKey="casestudies" />
    </PageShell>
  );
}
