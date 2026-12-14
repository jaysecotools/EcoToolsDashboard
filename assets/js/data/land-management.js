window.registerEcoTools({
  // =========================================================
  // 10. SOIL HEALTH (Basic + Advanced)
  // =========================================================
  "soil-basic": {
    id: "soil-basic",
    domainId: "soil",
    title: "Soil Health Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "soil-advanced",
    accent: "#795548",
    reference: "Introductory Soil Health Indicators",
    defaultCount: 6,
    presets: {
      healthy: { "Soil pH": 5, "Organic Matter": 4, "Nutrient Levels": 4, "Soil Compaction": 5, "Soil Moisture": 4, "Soil Biota": 5 },
      degraded: { "Soil pH": 1, "Organic Matter": 1, "Nutrient Levels": 2, "Soil Compaction": 1, "Soil Moisture": 1, "Soil Biota": 1 }
    },
    components: [
      {
        name: "Soil pH",
        category: "Chemistry",
        description: "Evaluates soil pH balance affecting nutrient availability and biology.",
        recommendation: "Adjust soil pH by adding agricultural lime to raise pH or sulfur to lower pH.",
        criteria: [
          "Very Poor: Extreme acidity or alkalinity severely limiting nutrient availability.",
          "Poor: Poor pH balance with significant nutrient lock-up.",
          "Fair: Moderate pH with some nutrient availability limitations.",
          "Good: Good pH with minor limitations.",
          "Very Good: Very good pH supporting healthy biology.",
          "Excellent: Optimal neutral-to-target pH with full nutrient availability."
        ]
      },
      {
        name: "Organic Matter",
        category: "Structure",
        description: "Assesses soil organic matter supporting structure, moisture, and fertility.",
        recommendation: "Increase organic matter by adding compost, cover crops, or organic mulches.",
        criteria: [
          "Very Poor: Very low organic matter; pale, crusted, poor structure.",
          "Poor: Low organic matter with weak soil aggregation.",
          "Fair: Moderate organic matter with acceptable structure.",
          "Good: Good dark topsoil with stable crumbs.",
          "Very Good: Very good organic matter supporting strong fertility.",
          "Excellent: Exceptional organic matter and soil structure."
        ]
      },
      {
        name: "Nutrient Levels",
        category: "Chemistry",
        description: "Measures availability of N, P, K and absence of plant deficiency symptoms.",
        recommendation: "Apply balanced organic amendments or targeted fertilizers based on soil tests.",
        criteria: [
          "Very Poor: Very low nutrient levels severely limiting plant growth.",
          "Poor: Low nutrient levels with clear deficiency signs.",
          "Fair: Moderate nutrients with minor growth limitations.",
          "Good: Good nutrient balance supporting steady growth.",
          "Very Good: Very good fertility with minimal limitations.",
          "Excellent: Optimal, well-balanced nutrient availability."
        ]
      },
      {
        name: "Soil Compaction",
        category: "Physical",
        description: "Tracks compaction affecting root penetration and water infiltration.",
        recommendation: "Reduce heavy machinery traffic on wet soil and use aeration/deep-rooted cover crops.",
        criteria: [
          "Very Poor: Severe hardpan compaction blocking roots and water infiltration.",
          "Poor: High compaction with significant root restriction.",
          "Fair: Moderate compaction in topsoil.",
          "Good: Low compaction with good infiltration.",
          "Very Good: Loose, friable soil structure.",
          "Excellent: No compaction; optimal root growth and drainage."
        ]
      },
      {
        name: "Soil Moisture",
        category: "Physical",
        description: "Evaluates moisture retention versus drought stress or waterlogging.",
        recommendation: "Use mulch to retain moisture and improve drainage in waterlogged zones.",
        criteria: [
          "Very Poor: Extremely dry or chronically waterlogged soil.",
          "Poor: Poor moisture balance affecting plants and microbes.",
          "Fair: Moderate moisture levels with seasonal stress.",
          "Good: Good plant-available moisture.",
          "Very Good: Very consistent moisture balance.",
          "Excellent: Optimal soil moisture for roots and soil biology."
        ]
      },
      {
        name: "Soil Biota",
        category: "Biology",
        description: "Assesses beneficial organisms such as earthworms, fungi, and microbes.",
        recommendation: "Minimize pesticide/tillage disturbance and maintain organic mulch cover.",
        criteria: [
          "Very Poor: Very low presence of earthworms and soil organisms.",
          "Poor: Low biological activity.",
          "Fair: Moderate presence of decomposers.",
          "Good: Good earthworm and microbial activity.",
          "Very Good: Abundant soil fauna and active litter breakdown.",
          "Excellent: Optimal, thriving soil food web."
        ]
      },
      {
        name: "Soil Erosion",
        category: "Physical",
        description: "Observes sheet, rill, or wind erosion removing fertile topsoil.",
        recommendation: "Maintain > 70% groundcover, plant cover crops, and use contour buffers.",
        criteria: [
          "Very Poor: Severe active sheet/gully erosion stripping topsoil.",
          "Poor: High erosion with visible sediment movement.",
          "Fair: Moderate localized erosion.",
          "Good: Low erosion with minor bare patches.",
          "Very Good: Very low erosion.",
          "Excellent: Zero erosion; protected, stable topsoil."
        ]
      },
      {
        name: "Soil Texture",
        category: "Physical",
        description: "Evaluates sand/silt/clay balance influencing drainage and water holding.",
        recommendation: "Buffer heavy clay or sandy extremes by building soil organic matter.",
        criteria: [
          "Very Poor: Extreme heavy clay or coarse sand severely limiting drainage/retention.",
          "Poor: Poor texture causing crusting or rapid leaching.",
          "Fair: Moderate texture with some drainage/retention limits.",
          "Good: Balanced texture with minor limitations.",
          "Very Good: Very favourable loamy texture.",
          "Excellent: Optimal well-structured loam."
        ]
      }
    ]
  },

  "soil-advanced": {
    id: "soil-advanced",
    domainId: "soil",
    title: "Soil Health Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Metric Quantitative)",
    partnerId: "soil-basic",
    accent: "#5d4037",
    reference: "Metric Soil Health Thresholds",
    defaultCount: 6,
    presets: {
      healthy: { "Soil pH": 5, "Organic Matter": 5, "Nutrient Levels": 4, "Soil Compaction": 5, "Soil Moisture": 4, "Soil Biota": 5 },
      degraded: { "Soil pH": 1, "Organic Matter": 1, "Nutrient Levels": 1, "Soil Compaction": 1, "Soil Moisture": 1, "Soil Biota": 1 }
    },
    components: [
      {
        name: "Soil pH",
        category: "Chemistry",
        description: "Measured soil pH (water / CaCl2).",
        recommendation: "Amend with lime or sulfur to target pH 6.0–7.2.",
        criteria: [
          "Very Poor: pH < 4.5 or > 9.0.",
          "Poor: pH 4.5–5.5 or 8.0–9.0.",
          "Fair: pH 5.5–6.0 or 7.5–8.0.",
          "Good: pH 6.0–6.5 or 7.0–7.5.",
          "Very Good: pH 6.5–7.0.",
          "Excellent: pH 6.8–7.2."
        ]
      },
      {
        name: "Organic Matter",
        category: "Structure",
        description: "Soil organic matter (% by weight).",
        recommendation: "Build organic matter above 3% using compost, cover crops, and stubble retention.",
        criteria: [
          "Very Poor: < 1% organic matter.",
          "Poor: 1–2% organic matter.",
          "Fair: 2–3% organic matter.",
          "Good: 3–4% organic matter.",
          "Very Good: 4–5% organic matter.",
          "Excellent: > 5% organic matter."
        ]
      },
      {
        name: "Nutrient Levels",
        category: "Chemistry",
        description: "Extractable N, P, K concentrations (ppm).",
        recommendation: "Balance N-P-K inputs using lab soil tests and organic amendments.",
        criteria: [
          "Very Poor: N < 10 ppm, P < 5 ppm, K < 50 ppm.",
          "Poor: N 10–20 ppm, P 5–10 ppm, K 50–100 ppm.",
          "Fair: N 20–30 ppm, P 10–20 ppm, K 100–150 ppm.",
          "Good: N 30–40 ppm, P 20–30 ppm, K 150–200 ppm.",
          "Very Good: N 40–50 ppm, P 30–40 ppm, K 200–250 ppm.",
          "Excellent: N > 50 ppm, P > 40 ppm, K > 250 ppm."
        ]
      },
      {
        name: "Soil Compaction",
        category: "Physical",
        description: "Penetrometer resistance (kPa).",
        recommendation: "Reduce compaction above 2000 kPa via controlled traffic and deep-rooted crops.",
        criteria: [
          "Very Poor: Penetration resistance > 3000 kPa.",
          "Poor: 2500–3000 kPa.",
          "Fair: 2000–2500 kPa.",
          "Good: 1500–2000 kPa.",
          "Very Good: 1000–1500 kPa.",
          "Excellent: < 1000 kPa."
        ]
      },
      {
        name: "Soil Moisture",
        category: "Physical",
        description: "Volumetric water content (% VWC).",
        recommendation: "Optimize irrigation and surface cover to maintain 20–30% VWC.",
        criteria: [
          "Very Poor: < 10% or > 40% VWC.",
          "Poor: 10–15% or 35–40% VWC.",
          "Fair: 15–20% or 30–35% VWC.",
          "Good: 20–25% or 28–30% VWC.",
          "Very Good: 25–28% VWC.",
          "Excellent: 25–27% VWC (optimal field capacity)."
        ]
      },
      {
        name: "Soil Biota",
        category: "Biology",
        description: "Earthworm density (individuals per cubic metre).",
        recommendation: "Reduce tillage and chemical inputs to raise earthworm density above 500/m³.",
        criteria: [
          "Very Poor: < 176 earthworms/m³.",
          "Poor: 176–353 earthworms/m³.",
          "Fair: 353–529 earthworms/m³.",
          "Good: 529–706 earthworms/m³.",
          "Very Good: 706–883 earthworms/m³.",
          "Excellent: > 883 earthworms/m³."
        ]
      },
      {
        name: "Soil Erosion",
        category: "Physical",
        description: "Estimated soil loss (metric tons/hectare/year).",
        recommendation: "Maintain cover crops and contour buffers to keep soil loss < 5 t/ha/yr.",
        criteria: [
          "Very Poor: > 22.4 metric tons/ha/year.",
          "Poor: 17.9–22.4 metric tons/ha/year.",
          "Fair: 13.4–17.9 metric tons/ha/year.",
          "Good: 8.9–13.4 metric tons/ha/year.",
          "Very Good: 4.5–8.9 metric tons/ha/year.",
          "Excellent: < 4.5 metric tons/ha/year."
        ]
      },
      {
        name: "Soil Texture",
        category: "Physical",
        description: "Extreme clay or sand fraction (%) affecting workability and drainage.",
        recommendation: "Add organic matter to improve aggregation in sandy or heavy-clay soils.",
        criteria: [
          "Very Poor: > 60% clay or coarse sand.",
          "Poor: 50–60% clay or coarse sand.",
          "Fair: 40–50% clay or sand.",
          "Good: 30–40% clay or sand.",
          "Very Good: 20–30% clay/sand (loam).",
          "Excellent: 10–20% clay with balanced silt/sand (ideal loam)."
        ]
      }
    ]
  },

  // =========================================================
  // 11. FARM HEALTH (Basic + Advanced)
  // =========================================================
  "farm-basic": {
    id: "farm-basic",
    domainId: "farm",
    title: "Farm Health Assessment",
    tier: "Basic",
    tierLabel: "Basic (Intermediate Qualitative)",
    partnerId: "farm-advanced",
    accent: "#a0522d",
    reference: "Introductory Agroecological Indicators",
    defaultCount: 5,
    presets: {
      healthy: { "Soil Quality": 5, "Water Management": 4, "Crop and Biodiversity": 4, "Pest, Disease, and Biosecurity Management": 5, "Nutrient Management": 4 },
      degraded: { "Soil Quality": 2, "Water Management": 1, "Crop and Biodiversity": 1, "Pest, Disease, and Biosecurity Management": 2, "Nutrient Management": 1 }
    },
    components: [
      {
        name: "Soil Quality",
        category: "Soil",
        description: "Evaluates soil health via pH, organic matter, and nutrient balance.",
        recommendation: "Improve soil quality by building organic matter and balancing pH.",
        criteria: [
          "Very Poor: Very poor soil health, low organic matter, and depleted nutrients.",
          "Poor: Poor soil health with suboptimal pH and fertility.",
          "Fair: Moderate soil health with acceptable structure.",
          "Good: Good soil health with balanced pH and nutrients.",
          "Very Good: Very good soil fertility and structure.",
          "Excellent: Exceptional soil health supporting resilient production."
        ]
      },
      {
        name: "Water Management",
        category: "Water",
        description: "Assesses irrigation efficiency, runoff control, and water conservation.",
        recommendation: "Optimize irrigation scheduling, fix leaks, and capture runoff.",
        criteria: [
          "Very Poor: Very inefficient water usage with no conservation measures.",
          "Poor: Inefficient irrigation and high evaporative/runoff loss.",
          "Fair: Moderate efficiency with some conservation practices.",
          "Good: Efficient water usage and good irrigation practices.",
          "Very Good: Very efficient water use and strong conservation.",
          "Excellent: Optimal precision water management."
        ]
      },
      {
        name: "Crop and Biodiversity",
        category: "Biodiversity",
        description: "Measures variety of crops, pastures, and beneficial plant diversity.",
        recommendation: "Diversify crop rotations, multi-species pastures, and cover crops.",
        criteria: [
          "Very Poor: Very low diversity (monoculture) with low resilience.",
          "Poor: Low diversity with few species dominating.",
          "Fair: Moderate crop and pasture diversity.",
          "Good: High crop/plant diversity with balanced rotations.",
          "Very Good: Very high diversity supporting pollinators and predators.",
          "Excellent: Exceptional agroecological diversity thriving."
        ]
      },
      {
        name: "Pest, Disease, and Biosecurity Management",
        category: "Biosecurity",
        description: "Tracks pest/disease control, IPM adoption, and farm biosecurity.",
        recommendation: "Practice integrated pest management (IPM) and strict visitor/stock hygiene.",
        criteria: [
          "Very Poor: High pest/disease pressure with ineffective biosecurity.",
          "Poor: Significant pest/disease outbreaks and weak biosecurity.",
          "Fair: Moderate pest pressure with basic biosecurity.",
          "Good: Low pest/disease levels with effective IPM and hygiene.",
          "Very Good: Very low pest incidence and strong biosecurity.",
          "Excellent: Minimal pest issues with comprehensive IPM and biosecurity."
        ]
      },
      {
        name: "Nutrient Management",
        category: "Soil",
        description: "Evaluates balanced fertilizer and organic amendment applications.",
        recommendation: "Match nutrient inputs to soil tests and use organic amendments to cut leaching.",
        criteria: [
          "Very Poor: Very poor nutrient management with imbalanced inputs/runoff.",
          "Poor: Suboptimal application and low soil fertility.",
          "Fair: Moderate nutrient budgeting.",
          "Good: Balanced nutrient application maintaining fertility.",
          "Very Good: Precision nutrient management with high soil fertility.",
          "Excellent: Optimal closed-loop nutrient stewardship."
        ]
      },
      {
        name: "Animal Health and Welfare",
        category: "Livestock",
        description: "Assesses livestock health, shade/shelter, and living conditions.",
        recommendation: "Ensure clean water, shelterbelts, nutritional balance, and routine vet checks.",
        criteria: [
          "Very Poor: Very poor welfare with inadequate shelter or high disease.",
          "Poor: Suboptimal conditions and moderate disease prevalence.",
          "Fair: Acceptable conditions with occasional health issues.",
          "Good: Good living conditions and low disease prevalence.",
          "Very Good: High-quality welfare and minimal illness.",
          "Excellent: Optimal livestock health and low-stress environments."
        ]
      },
      {
        name: "Energy Use and Efficiency",
        category: "Sustainability",
        description: "Measures farm energy efficiency and renewable energy adoption.",
        recommendation: "Adopt solar/renewables and maintain machinery for fuel efficiency.",
        criteria: [
          "Very Poor: Very high energy consumption with zero renewables.",
          "Poor: High energy use with minimal renewables.",
          "Fair: Moderate consumption with partial efficiency upgrades.",
          "Good: Low energy consumption with good renewable integration.",
          "Very Good: Very high energy efficiency and renewable supply.",
          "Excellent: Exceptional low-carbon renewable energy operation."
        ]
      },
      {
        name: "Waste Management",
        category: "Management",
        description: "Evaluates composting, silage wrap recycling, and chemical disposal.",
        recommendation: "Compost organic waste and use accredited recycling/drum-muster programs.",
        criteria: [
          "Very Poor: Inadequate disposal or burning/dumping of farm waste.",
          "Poor: Suboptimal handling and low recycling.",
          "Fair: Acceptable waste handling with minor gaps.",
          "Good: Effective recycling and compliant disposal.",
          "Very Good: Highly effective circular waste reuse.",
          "Excellent: Comprehensive zero-waste and safe disposal system."
        ]
      },
      {
        name: "Native Shelterbelts and Habitat Availability",
        category: "Biodiversity",
        description: "Assesses native windbreaks, riparian strips, and wildlife habitat.",
        recommendation: "Plant multi-storey native shelterbelts to shelter stock and support beneficial wildlife.",
        criteria: [
          "Very Poor: Very poor or absent native shelterbelts.",
          "Poor: Sparse shelterbelts with low habitat value.",
          "Fair: Moderate native shelterbelts.",
          "Good: Good native windbreaks supporting wildlife.",
          "Very Good: Very good connected shelterbelt network.",
          "Excellent: Comprehensive native shelterbelts boosting farm resilience."
        ]
      }
    ]
  },

  "farm-advanced": {
    id: "farm-advanced",
    domainId: "farm",
    title: "Farm Health Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "farm-basic",
    accent: "#7a3b1e",
    reference: "Quantitative Farm Sustainability Metrics",
    defaultCount: 5,
    presets: {
      healthy: { "Soil Quality": 5, "Water Management": 5, "Crop and Biodiversity": 4, "Pest, Disease, and Biosecurity Management": 5, "Nutrient Management": 5 },
      degraded: { "Soil Quality": 1, "Water Management": 1, "Crop and Biodiversity": 1, "Pest, Disease, and Biosecurity Management": 1, "Nutrient Management": 1 }
    },
    components: [
      {
        name: "Soil Quality",
        category: "Soil",
        description: "Measured via pH, organic matter (%), and extractable nitrogen (ppm).",
        recommendation: "Target pH 6.1–7.2, OM > 3%, and balanced soil N via cover cropping.",
        criteria: [
          "Very Poor: pH < 5.0, OM < 1%, N < 20 ppm.",
          "Poor: pH 5.0–5.5, OM 1–2%, N 20–40 ppm.",
          "Fair: pH 5.6–6.0, OM 2–3%, N 41–60 ppm.",
          "Good: pH 6.1–6.5, OM 3–4%, N 61–80 ppm.",
          "Very Good: pH 6.6–7.0, OM 4–5%, N 81–100 ppm.",
          "Excellent: pH 6.8–7.3, OM > 5%, N > 100 ppm."
        ]
      },
      {
        name: "Water Management",
        category: "Water",
        description: "Measured via Water Use Efficiency (WUE %) and Irrigation Efficiency (%).",
        recommendation: "Upgrade to soil-moisture-guided drip/variable irrigation > 70% efficiency.",
        criteria: [
          "Very Poor: WUE < 30%, Irrigation Efficiency < 40%.",
          "Poor: WUE 30–40%, Irrigation Efficiency 41–50%.",
          "Fair: WUE 41–50%, Irrigation Efficiency 51–60%.",
          "Good: WUE 51–60%, Irrigation Efficiency 61–70%.",
          "Very Good: WUE 61–70%, Irrigation Efficiency 71–80%.",
          "Excellent: WUE > 70%, Irrigation Efficiency > 80%."
        ]
      },
      {
        name: "Crop and Biodiversity",
        category: "Biodiversity",
        description: "Measured via Crop Diversity Index (CDI) and on-farm species richness.",
        recommendation: "Lift CDI > 0.4 through multi-species pastures, intercropping, and rotations.",
        criteria: [
          "Very Poor: CDI < 0.2, Species Richness < 5.",
          "Poor: CDI 0.2–0.3, Species Richness 5–10.",
          "Fair: CDI 0.3–0.4, Species Richness 11–15.",
          "Good: CDI 0.4–0.5, Species Richness 16–20.",
          "Very Good: CDI 0.5–0.6, Species Richness 21–25.",
          "Excellent: CDI > 0.6, Species Richness > 25."
        ]
      },
      {
        name: "Pest, Disease, and Biosecurity Management",
        category: "Biosecurity",
        description: "Measured via Pest/Disease Incidence (%) and Biosecurity Breaches/year.",
        recommendation: "Enforce farmgate washdown logs and IPM thresholds to keep incidence < 15%.",
        criteria: [
          "Very Poor: Incidence > 50%, Breaches > 5/year.",
          "Poor: Incidence 40–50%, Breaches 4–5/year.",
          "Fair: Incidence 30–39%, Breaches 3–4/year.",
          "Good: Incidence 20–29%, Breaches 2–3/year.",
          "Very Good: Incidence 10–19%, Breaches 1–2/year.",
          "Excellent: Incidence < 10%, Breaches < 1/year."
        ]
      },
      {
        name: "Nutrient Management",
        category: "Soil",
        description: "Measured via Nutrient Use Efficiency (NUE %) and Soil Fertility Index (SFI).",
        recommendation: "Split fertilizer applications and incorporate legumes to raise NUE > 60%.",
        criteria: [
          "Very Poor: NUE < 30%, SFI < 2.",
          "Poor: NUE 30–40%, SFI 2–3.",
          "Fair: NUE 41–50%, SFI 3–4.",
          "Good: NUE 51–60%, SFI 4–5.",
          "Very Good: NUE 61–70%, SFI 5–6.",
          "Excellent: NUE > 70%, SFI > 6."
        ]
      },
      {
        name: "Animal Health and Welfare",
        category: "Livestock",
        description: "Measured via annual Mortality Rate (%) and Disease Incidence (%).",
        recommendation: "Review vaccination, parasite drench resistance, and shelter provision.",
        criteria: [
          "Very Poor: Mortality > 10%, Disease Incidence > 20%.",
          "Poor: Mortality 8–10%, Disease Incidence 15–20%.",
          "Fair: Mortality 6–7%, Disease Incidence 10–14%.",
          "Good: Mortality 4–5%, Disease Incidence 5–9%.",
          "Very Good: Mortality 2–3%, Disease Incidence 1–4%.",
          "Excellent: Mortality < 2%, Disease Incidence < 1%."
        ]
      },
      {
        name: "Energy Use and Efficiency",
        category: "Sustainability",
        description: "Measured via Energy Use Intensity (kWh/ha) and Renewable Share (%).",
        recommendation: "Install solar pumping/coolrooms and audit diesel use per hectare.",
        criteria: [
          "Very Poor: EUI > 300 kWh/ha, Renewables < 10%.",
          "Poor: EUI 250–300 kWh/ha, Renewables 10–20%.",
          "Fair: EUI 200–249 kWh/ha, Renewables 21–30%.",
          "Good: EUI 150–199 kWh/ha, Renewables 31–40%.",
          "Very Good: EUI 100–149 kWh/ha, Renewables 41–50%.",
          "Excellent: EUI < 100 kWh/ha, Renewables > 50%."
        ]
      },
      {
        name: "Waste Management",
        category: "Management",
        description: "Measured via Waste Recycling Rate (%) and Disposal Compliance (%).",
        recommendation: "Track plastic/chemical container recovery to exceed 80% compliance.",
        criteria: [
          "Very Poor: Recycling < 20%, Compliance < 50%.",
          "Poor: Recycling 20–30%, Compliance 51–60%.",
          "Fair: Recycling 31–40%, Compliance 61–70%.",
          "Good: Recycling 41–50%, Compliance 71–80%.",
          "Very Good: Recycling 51–60%, Compliance 81–90%.",
          "Excellent: Recycling > 60%, Compliance > 90%."
        ]
      },
      {
        name: "Native Shelterbelts and Habitat Availability",
        category: "Biodiversity",
        description: "Measured via Native Vegetation Cover (%) and Habitat Quality Index (HQI).",
        recommendation: "Revegetate paddock margins and gullies toward > 20% native cover.",
        criteria: [
          "Very Poor: Native Cover < 5%, HQI < 2.",
          "Poor: Native Cover 5–10%, HQI 2–3.",
          "Fair: Native Cover 11–15%, HQI 3–4.",
          "Good: Native Cover 16–20%, HQI 4–5.",
          "Very Good: Native Cover 21–25%, HQI 5–6.",
          "Excellent: Native Cover > 25%, HQI > 6."
        ]
      }
    ]
  },

  // =========================================================
  // 12. BIOSECURITY ASSESSMENT (Basic + Advanced)
  // =========================================================
  "biosecurity-basic": {
    id: "biosecurity-basic",
    domainId: "biosecurity",
    title: "Biosecurity Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "biosecurity-advanced",
    accent: "#8b0000",
    reference: "Introductory Biosecurity Risk Indicators",
    defaultCount: 6,
    presets: {
      healthy: { "Pest Presence": 5, "Disease Presence": 5, "Biosecurity Measures": 4, "Risk Assessment": 5, "Invasive Species": 4, "Human Impact": 5 },
      degraded: { "Pest Presence": 1, "Disease Presence": 2, "Biosecurity Measures": 1, "Risk Assessment": 1, "Invasive Species": 1, "Human Impact": 2 }
    },
    components: [
      {
        name: "Pest Presence",
        category: "Threats",
        description: "Monitors the presence of agricultural or environmental pests.",
        recommendation: "Implement integrated pest management (IPM) and regular trapping.",
        criteria: [
          "Very Poor: High presence of pests causing severe damage.",
          "Poor: Significant presence causing noticeable damage.",
          "Fair: Moderate presence with localized damage.",
          "Good: Low presence with minimal damage.",
          "Very Good: Very low presence with negligible damage.",
          "Excellent: No pest presence; effective control maintained."
        ]
      },
      {
        name: "Disease Presence",
        category: "Threats",
        description: "Assesses plant and animal pathogens/diseases in the area.",
        recommendation: "Isolate symptomatic stock/plants and strengthen disease surveillance.",
        criteria: [
          "Very Poor: High disease presence causing severe impact.",
          "Poor: Significant disease outbreaks.",
          "Fair: Moderate localized disease presence.",
          "Good: Low disease presence with minimal impact.",
          "Very Good: Very low presence with negligible impact.",
          "Excellent: Disease-free status maintained."
        ]
      },
      {
        name: "Biosecurity Measures",
        category: "Management",
        description: "Evaluates washdown, quarantine, signage, and inspection protocols.",
        recommendation: "Strengthen quarantine zones, vehicle washdowns, and visitor sign-in.",
        criteria: [
          "Very Poor: Very poor measures with high risk of breaches.",
          "Poor: Poor measures with significant breach risk.",
          "Fair: Moderate protocols with occasional gaps.",
          "Good: Good biosecurity protocols with low risk.",
          "Very Good: Very good measures with negligible breach risk.",
          "Excellent: Comprehensive, strictly enforced biosecurity controls."
        ]
      },
      {
        name: "Risk Assessment",
        category: "Management",
        description: "Assesses pathway risks (stock imports, feed, soil, machinery, visitors).",
        recommendation: "Conduct regular pathway risk reviews and update emergency response plans.",
        criteria: [
          "Very Poor: Very high unmanaged biosecurity threat risk.",
          "Poor: High threat risk with significant potential impact.",
          "Fair: Moderate risk with partial mitigation.",
          "Good: Low risk with documented management plans.",
          "Very Good: Very low risk with proactive monitoring.",
          "Excellent: Comprehensive risk management and readiness."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Monitors the impact and spread of declared weeds and feral species.",
        recommendation: "Map invasive hotspots and maintain buffer-zone eradication.",
        criteria: [
          "Very Poor: High spread severely affecting production/ecosystem.",
          "Poor: Significant spread causing noticeable harm.",
          "Fair: Moderate localized spread.",
          "Good: Low presence with minimal impact.",
          "Very Good: Very low presence.",
          "Excellent: Zero declared invasive species present."
        ]
      },
      {
        name: "Human Impact",
        category: "Vectors",
        description: "Evaluates human/vehicle vector movement and compliance.",
        recommendation: "Restrict unnecessary vehicle entry and provide clean-down stations.",
        criteria: [
          "Very Poor: High uncontrolled movement causing severe contamination risk.",
          "Poor: Significant uncontrolled visitor/vehicle traffic.",
          "Fair: Moderate traffic with partial hygiene controls.",
          "Good: Low vector risk with controlled entry.",
          "Very Good: Very low vector risk.",
          "Excellent: Strictly controlled movement with full hygiene compliance."
        ]
      },
      {
        name: "Ecosystem Health",
        category: "Resilience",
        description: "Assesses overall ecosystem resilience against biosecurity incursions.",
        recommendation: "Protect native vegetation buffers to resist weed/pest colonization.",
        criteria: [
          "Very Poor: Very poor resilience; vulnerable to rapid invasion.",
          "Poor: Poor resilience.",
          "Fair: Moderate resilience.",
          "Good: Good ecological resilience.",
          "Very Good: Very good resilience.",
          "Excellent: Exceptional resilience resisting incursions."
        ]
      }
    ]
  },

  "biosecurity-advanced": {
    id: "biosecurity-advanced",
    domainId: "biosecurity",
    title: "Biosecurity Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "biosecurity-basic",
    accent: "#600000",
    reference: "Quantitative Biosecurity Audit Metrics",
    defaultCount: 6,
    presets: {
      healthy: { "Pest Presence": 5, "Disease Presence": 5, "Biosecurity Measures": 5, "Risk Assessment": 5, "Invasive Species": 4, "Human Impact": 5 },
      degraded: { "Pest Presence": 1, "Disease Presence": 1, "Biosecurity Measures": 1, "Risk Assessment": 1, "Invasive Species": 1, "Human Impact": 1 }
    },
    components: [
      {
        name: "Pest Presence",
        category: "Threats",
        description: "Percentage of surveyed plots/stock affected by target pests.",
        recommendation: "Trigger IPM intervention whenever pest incidence exceeds 10%.",
        criteria: [
          "Very Poor: > 50% plots/stock affected.",
          "Poor: 30–50% affected.",
          "Fair: 15–30% affected.",
          "Good: 5–15% affected.",
          "Very Good: 1–5% affected.",
          "Excellent: < 1% or 0% target pest detection."
        ]
      },
      {
        name: "Disease Presence",
        category: "Threats",
        description: "Percentage prevalence of symptomatic plants or livestock.",
        recommendation: "Isolate affected units and lab-verify pathogens above 2% prevalence.",
        criteria: [
          "Very Poor: > 25% disease prevalence.",
          "Poor: 15–25% prevalence.",
          "Fair: 8–15% prevalence.",
          "Good: 3–8% prevalence.",
          "Very Good: 0.5–3% prevalence.",
          "Excellent: < 0.5% or 0% disease prevalence."
        ]
      },
      {
        name: "Biosecurity Measures",
        category: "Management",
        description: "Compliance rate (%) across quarantine, washdown, and vendor declarations.",
        recommendation: "Audit gate logs and achieve > 90% protocol compliance.",
        criteria: [
          "Very Poor: < 25% biosecurity checklist compliance.",
          "Poor: 25–50% compliance.",
          "Fair: 50–70% compliance.",
          "Good: 70–85% compliance.",
          "Very Good: 85–95% compliance.",
          "Excellent: > 95% verified compliance."
        ]
      },
      {
        name: "Risk Assessment",
        category: "Management",
        description: "Exposure frequency of unscreened high-risk pathways per month.",
        recommendation: "Eliminate unscreened stock/soil/machinery introductions.",
        criteria: [
          "Very Poor: > 10 unscreened high-risk movements/month.",
          "Poor: 6–10 unscreened movements/month.",
          "Fair: 3–5 unscreened movements/month.",
          "Good: 1–2 unscreened movements/month.",
          "Very Good: Rare (< 1/month) with quarantine.",
          "Excellent: 0 unscreened movements; full vendor declaration & quarantine."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Percentage of property/site area occupied by declared invasive species.",
        recommendation: "Contain outliers immediately and reduce total cover below 5%.",
        criteria: [
          "Very Poor: > 40% area invaded.",
          "Poor: 25–40% area invaded.",
          "Fair: 10–25% area invaded.",
          "Good: 5–10% area invaded.",
          "Very Good: 1–5% area invaded.",
          "Excellent: < 1% invasive species cover."
        ]
      },
      {
        name: "Human Impact",
        category: "Vectors",
        description: "Percentage of external vehicles/equipment entering without washdown.",
        recommendation: "Mandate clean-down certificates and locked perimeter gates.",
        criteria: [
          "Very Poor: > 60% unwashed external entries.",
          "Poor: 40–60% unwashed entries.",
          "Fair: 20–40% unwashed entries.",
          "Good: 5–20% unwashed entries.",
          "Very Good: 1–5% unwashed entries.",
          "Excellent: 0% unwashed external machinery/vehicles."
        ]
      },
      {
        name: "Ecosystem Health",
        category: "Resilience",
        description: "Percentage of intact native ground/canopy cover buffering against invasion.",
        recommendation: "Restore bare disturbed ground > 85% cover to suppress weed establishment.",
        criteria: [
          "Very Poor: < 20% intact buffering cover.",
          "Poor: 20–40% intact cover.",
          "Fair: 40–60% intact cover.",
          "Good: 60–80% intact cover.",
          "Very Good: 80–90% intact cover.",
          "Excellent: > 90% intact, resilient ecosystem cover."
        ]
      }
    ]
  },

  // =========================================================
  // 13. ENVIRONMENTAL IMPACT ASSESSMENT (Basic + Advanced)
  // =========================================================
  "eia-basic": {
    id: "eia-basic",
    domainId: "eia",
    title: "Environmental Impact Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "eia-advanced",
    accent: "#2e7d32",
    reference: "Introductory Project Screening",
    defaultCount: 6,
    presets: {
      healthy: { "Air Quality": 5, "Water Resources": 5, "Soil and Land Use": 4, "Biodiversity": 5, "Human Health": 5, "Cultural Heritage": 5 },
      degraded: { "Air Quality": 2, "Water Resources": 1, "Soil and Land Use": 1, "Biodiversity": 1, "Human Health": 2, "Cultural Heritage": 2 }
    },
    components: [
      {
        name: "Air Quality",
        category: "Atmosphere",
        description: "Assesses project impact on dust, particulates, and emissions.",
        recommendation: "Implement dust suppression, emission scrubbers, and air monitoring.",
        criteria: [
          "Very Poor: Significant deterioration in air quality with high pollutants.",
          "Poor: Noticeable deterioration with moderate pollutants.",
          "Fair: Moderate localized impact on air quality.",
          "Good: Minor impact with low pollutant levels.",
          "Very Good: Minimal impact with negligible emissions.",
          "Excellent: No negative impact on air quality."
        ]
      },
      {
        name: "Water Resources",
        category: "Water",
        description: "Evaluates contamination risk or depletion of local water resources.",
        recommendation: "Implement sediment traps, bunding, and sustainable water extraction limits.",
        criteria: [
          "Very Poor: Severe contamination or depletion of water resources.",
          "Poor: Noticeable contamination or depletion.",
          "Fair: Moderate impact on local waterways/groundwater.",
          "Good: Minor impact with effective runoff controls.",
          "Very Good: Minimal impact with strong safeguards.",
          "Excellent: No negative impact; pristine water maintained."
        ]
      },
      {
        name: "Soil and Land Use",
        category: "Land",
        description: "Assesses soil disturbance, erosion, and land-use compatibility.",
        recommendation: "Adopt erosion controls, topsoil stockpiling, and progressive rehabilitation.",
        criteria: [
          "Very Poor: Significant soil degradation and unsustainable land use.",
          "Poor: Noticeable soil degradation or clearing.",
          "Fair: Moderate soil/land-use impact.",
          "Good: Minor impact with sound land management.",
          "Very Good: Minimal impact and sustainable siting.",
          "Excellent: No negative soil impact; optimal land stewardship."
        ]
      },
      {
        name: "Biodiversity",
        category: "Ecology",
        description: "Evaluates habitat clearing, fragmentation, and threatened species risk.",
        recommendation: "Avoid sensitive habitats, retain corridors, and offset residual impacts.",
        criteria: [
          "Very Poor: Significant biodiversity loss affecting many species.",
          "Poor: Noticeable loss affecting several species.",
          "Fair: Moderate localized biodiversity impact.",
          "Good: Minor impact affecting few species.",
          "Very Good: Minimal impact with buffers intact.",
          "Excellent: No negative biodiversity impact."
        ]
      },
      {
        name: "Human Health",
        category: "Community",
        description: "Assesses community exposure to hazards, dust, or chemical risks.",
        recommendation: "Reduce pollutant exposure and enforce strict occupational/public safety buffers.",
        criteria: [
          "Very Poor: Significant negative impact with severe health risks.",
          "Poor: Noticeable health risks.",
          "Fair: Moderate risk requiring mitigation.",
          "Good: Minor impact with low risk.",
          "Very Good: Minimal impact with negligible risk.",
          "Excellent: No adverse human health risks."
        ]
      },
      {
        name: "Cultural Heritage",
        category: "Heritage",
        description: "Evaluates risks to Aboriginal and historic cultural heritage sites.",
        recommendation: "Consult Traditional Owners, survey heritage sites, and enforce exclusion zones.",
        criteria: [
          "Very Poor: Significant damage to cultural heritage sites and values.",
          "Poor: Noticeable damage or disturbance.",
          "Fair: Moderate indirect impact.",
          "Good: Minor managed risk with buffers.",
          "Very Good: Minimal risk; sites actively protected.",
          "Excellent: Zero impact; cultural heritage fully preserved."
        ]
      },
      {
        name: "Climate Change",
        category: "Atmosphere",
        description: "Assesses greenhouse gas emissions and climate resilience.",
        recommendation: "Reduce project GHG emissions and adopt renewable/low-carbon design.",
        criteria: [
          "Very Poor: High greenhouse gas emissions without mitigation.",
          "Poor: Moderate-to-high emissions.",
          "Fair: Moderate emissions with partial offsets.",
          "Good: Low emissions with efficiency measures.",
          "Very Good: Very low emissions.",
          "Excellent: Net-zero or negligible climate impact."
        ]
      },
      {
        name: "Noise Levels",
        category: "Amenity",
        description: "Evaluates acoustic disturbance to residents and wildlife.",
        recommendation: "Restrict operating hours and install acoustic barriers/mufflers.",
        criteria: [
          "Very Poor: Severe noise disturbance.",
          "Poor: Noticeable moderate disturbance.",
          "Fair: Moderate intermittent noise.",
          "Good: Minor noise disturbance.",
          "Very Good: Minimal noise impact.",
          "Excellent: No acoustic disturbance."
        ]
      },
      {
        name: "Waste Management",
        category: "Operations",
        description: "Assesses solid, liquid, and hazardous waste handling.",
        recommendation: "Implement waste reduction, segregation, and licensed disposal.",
        criteria: [
          "Very Poor: Severe waste mismanagement causing environmental harm.",
          "Poor: Noticeable waste control issues.",
          "Fair: Moderate waste management.",
          "Good: Good waste minimization and containment.",
          "Very Good: Very strong recycling and safe disposal.",
          "Excellent: Zero-harm closed-loop waste management."
        ]
      },
      {
        name: "Visual Aesthetics",
        category: "Amenity",
        description: "Evaluates visual intrusion on landscapes and scenic values.",
        recommendation: "Use vegetative screening, sympathetic colours, and low-profile siting.",
        criteria: [
          "Very Poor: Severe visual disturbance to scenic landscape.",
          "Poor: Noticeable visual intrusion.",
          "Fair: Moderate visual impact.",
          "Good: Minor visual impact with screening.",
          "Very Good: Minimal visual impact.",
          "Excellent: Harmonious design with no visual disturbance."
        ]
      },
      {
        name: "Transportation",
        category: "Operations",
        description: "Assesses heavy vehicle traffic, congestion, and road safety.",
        recommendation: "Schedule off-peak haulage and promote low-impact transport.",
        criteria: [
          "Very Poor: Severe traffic disruption and safety risk.",
          "Poor: Noticeable congestion and road wear.",
          "Fair: Moderate transport impact.",
          "Good: Minor traffic impact.",
          "Very Good: Minimal traffic disruption.",
          "Excellent: Smooth, low-impact transport logistics."
        ]
      }
    ]
  },

  "eia-advanced": {
    id: "eia-advanced",
    domainId: "eia",
    title: "Environmental Impact Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "eia-basic",
    accent: "#1b5e20",
    reference: "Quantitative EIA Screening Thresholds",
    defaultCount: 6,
    presets: {
      healthy: { "Air Quality": 5, "Water Resources": 5, "Soil and Land Use": 5, "Biodiversity": 4, "Human Health": 5, "Cultural Heritage": 5 },
      degraded: { "Air Quality": 1, "Water Resources": 1, "Soil and Land Use": 1, "Biodiversity": 1, "Human Health": 1, "Cultural Heritage": 1 }
    },
    components: [
      {
        name: "Air Quality",
        category: "Atmosphere",
        description: "Measured via PM2.5, PM10, and NO2 concentrations (µg/m³).",
        recommendation: "Deploy real-time dust/NO2 monitors and halt dusty works during high winds.",
        criteria: [
          "Very Poor: PM2.5 > 150, PM10 > 300, NO2 > 200 µg/m³.",
          "Poor: PM2.5 100–150, PM10 200–300, NO2 150–200 µg/m³.",
          "Fair: PM2.5 50–100, PM10 100–200, NO2 100–150 µg/m³.",
          "Good: PM2.5 25–50, PM10 50–100, NO2 50–100 µg/m³.",
          "Very Good: PM2.5 10–25, PM10 20–50, NO2 20–50 µg/m³.",
          "Excellent: PM2.5 < 10, PM10 < 20, NO2 < 20 µg/m³."
        ]
      },
      {
        name: "Water Resources",
        category: "Water",
        description: "Contaminant load (mg/L) and water availability (% of demand).",
        recommendation: "Install closed-loop water recycling and treatment ponds.",
        criteria: [
          "Very Poor: Contaminants > 100 mg/L, availability < 50% demand.",
          "Poor: Contaminants 50–100 mg/L, availability 50–70%.",
          "Fair: Contaminants 20–50 mg/L, availability 70–90%.",
          "Good: Contaminants 10–20 mg/L, availability 90–100%.",
          "Very Good: Contaminants 5–10 mg/L, availability 100–110%.",
          "Excellent: Contaminants < 5 mg/L, availability > 110%."
        ]
      },
      {
        name: "Soil and Land Use",
        category: "Land",
        description: "Soil erosion rate (t/ha/year) and land-use change (%).",
        recommendation: "Keep bare soil erosion < 5 t/ha/yr via hydro-mulch and silt fences.",
        criteria: [
          "Very Poor: Erosion > 50 t/ha/yr, land use change > 50%.",
          "Poor: Erosion 30–50 t/ha/yr, change 30–50%.",
          "Fair: Erosion 10–30 t/ha/yr, change 10–30%.",
          "Good: Erosion 5–10 t/ha/yr, change 5–10%.",
          "Very Good: Erosion 1–5 t/ha/yr, change 1–5%.",
          "Excellent: Erosion < 1 t/ha/yr, change < 1%."
        ]
      },
      {
        name: "Biodiversity",
        category: "Ecology",
        description: "Estimated % species loss and % habitat fragmentation.",
        recommendation: "Redesign footprint to keep habitat fragmentation < 5%.",
        criteria: [
          "Very Poor: > 50% species loss, fragmentation > 50%.",
          "Poor: 30–50% loss, fragmentation 30–50%.",
          "Fair: 10–30% loss, fragmentation 10–30%.",
          "Good: 5–10% loss, fragmentation 5–10%.",
          "Very Good: 1–5% loss, fragmentation 1–5%.",
          "Excellent: < 1% species loss and fragmentation."
        ]
      },
      {
        name: "Human Health",
        category: "Community",
        description: "Percentage of surrounding population exposed to health impacts.",
        recommendation: "Mitigate emissions and maintain strict public exclusion buffers.",
        criteria: [
          "Very Poor: > 50% population affected by severe issues.",
          "Poor: 30–50% affected by moderate issues.",
          "Fair: 10–30% affected by mild issues.",
          "Good: 5–10% affected by minor issues.",
          "Very Good: 1–5% negligible issues.",
          "Excellent: < 1% population affected."
        ]
      },
      {
        name: "Cultural Heritage",
        category: "Heritage",
        description: "Percentage of recorded heritage sites impacted.",
        recommendation: "Maintain 100% no-go buffers around registered heritage assets.",
        criteria: [
          "Very Poor: > 50% cultural sites severely damaged.",
          "Poor: 30–50% moderately damaged.",
          "Fair: 10–30% slightly damaged.",
          "Good: 5–10% minimally disturbed.",
          "Very Good: 1–5% negligible indirect impact.",
          "Excellent: < 1% / 0% cultural sites damaged."
        ]
      },
      {
        name: "Climate Change",
        category: "Atmosphere",
        description: "Estimated project emissions (tons CO2e/year).",
        recommendation: "Electrify plant/fleet and purchase verified renewable power.",
        criteria: [
          "Very Poor: > 1000 tons CO2e/year.",
          "Poor: 500–1000 tons CO2e/year.",
          "Fair: 200–500 tons CO2e/year.",
          "Good: 100–200 tons CO2e/year.",
          "Very Good: 50–100 tons CO2e/year.",
          "Excellent: < 50 tons CO2e/year."
        ]
      },
      {
        name: "Noise Levels",
        category: "Amenity",
        description: "Sustained receptor noise levels in dB(A) (> 8 hours/day).",
        recommendation: "Enforce acoustic shrouds and keep boundary noise < 55 dB(A).",
        criteria: [
          "Very Poor: > 85 dB(A).",
          "Poor: 70–85 dB(A).",
          "Fair: 55–70 dB(A).",
          "Good: 40–55 dB(A).",
          "Very Good: 25–40 dB(A).",
          "Excellent: < 25 dB(A)."
        ]
      },
      {
        name: "Waste Management",
        category: "Operations",
        description: "Percentage of total project waste improperly managed.",
        recommendation: "Track waste manifests to keep improper disposal < 10%.",
        criteria: [
          "Very Poor: > 80% waste improperly managed.",
          "Poor: 60–80% improperly managed.",
          "Fair: 40–60% improperly managed.",
          "Good: 20–40% improperly managed.",
          "Very Good: 10–20% improperly managed.",
          "Excellent: < 10% improperly managed."
        ]
      },
      {
        name: "Visual Aesthetics",
        category: "Amenity",
        description: "Estimated % of key viewsheds visually disturbed.",
        recommendation: "Rehabilitate cut slopes and screen plant with native vegetation.",
        criteria: [
          "Very Poor: > 50% visual disturbance.",
          "Poor: 30–50% visual disturbance.",
          "Fair: 10–30% visual disturbance.",
          "Good: 5–10% visual disturbance.",
          "Very Good: 1–5% visual disturbance.",
          "Excellent: < 1% visual disturbance."
        ]
      },
      {
        name: "Transportation",
        category: "Operations",
        description: "Percentage increase in local travel time from project traffic.",
        recommendation: "Use traffic management plans and staggered haulage windows.",
        criteria: [
          "Very Poor: > 50% increase in travel time.",
          "Poor: 30–50% increase.",
          "Fair: 10–30% increase.",
          "Good: 5–10% increase.",
          "Very Good: 1–5% increase.",
          "Excellent: < 1% increase in travel time."
        ]
      }
    ]
  },

  // =========================================================
  // 14. HOME BUSHFIRE PREPAREDNESS (Basic + Advanced)
  // (Commented out on dashboard in tools-registry.js; score = Preparedness %)
  // =========================================================
  "bushfire-basic": {
    id: "bushfire-basic",
    domainId: "bushfire",
    title: "Home Bushfire Preparedness",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "bushfire-advanced",
    accent: "#e64a19",
    reference: "Introductory Property Fire Readiness",
    defaultCount: 6,
    presets: {
      healthy: { "Proximity to Vegetation": 5, "Roof Material": 5, "Gutter Maintenance": 5, "Defensible Space": 4, "Access to Water Supply": 5, "Emergency Escape Routes": 5 },
      degraded: { "Proximity to Vegetation": 1, "Roof Material": 1, "Gutter Maintenance": 0, "Defensible Space": 1, "Access to Water Supply": 1, "Emergency Escape Routes": 2 }
    },
    components: [
      {
        name: "Proximity to Vegetation",
        category: "Site",
        description: "How close flammable bushland or dense trees sit to the home.",
        recommendation: "Clear overhanging branches and increase separation from continuous bushland.",
        criteria: [
          "Very Poor Preparedness: Flammable bushland immediately against walls/eaves.",
          "Poor: Dense flammable vegetation close to the house.",
          "Fair: Moderate separation with some nearby trees/shrubs.",
          "Good: Good separation from continuous bushland.",
          "Very Good: Wide separation with low-fuel garden.",
          "Excellent: Isolated from flammable vegetation."
        ]
      },
      {
        name: "Roof Material",
        category: "Building",
        description: "Resilience of roofing against windborne ember attack.",
        recommendation: "Upgrade vulnerable roofing and seal gaps/sarking against embers.",
        criteria: [
          "Very Poor Preparedness: Highly flammable, unsealed roofing.",
          "Poor: Flammable or poorly sealed roof.",
          "Fair: Moderately resistant roof with minor gaps.",
          "Good: Fire-resistant roofing material.",
          "Very Good: Highly fire-resistant, well-sealed roof.",
          "Excellent: Non-combustible ember-proof roof."
        ]
      },
      {
        name: "Gutter Maintenance",
        category: "Maintenance",
        description: "Amount of dry leaves and debris accumulated in roof gutters.",
        recommendation: "Clean gutters regularly before and during fire season or fit metal gutter guards.",
        criteria: [
          "Very Poor Preparedness: Gutters packed with dry leaves and twigs.",
          "Poor: Gutters partially filled with dry debris.",
          "Fair: Gutters cleaned occasionally; light debris present.",
          "Good: Gutters mostly clear.",
          "Very Good: Gutters regularly cleaned and clear.",
          "Excellent: Completely clear or ember-guarded metal gutters."
        ]
      },
      {
        name: "Defensible Space",
        category: "Site",
        description: "Cleared, low-fuel buffer zone maintained around the dwelling.",
        recommendation: "Maintain mown grass, gravel paths, and non-flammable zones around buildings.",
        criteria: [
          "Very Poor Preparedness: No cleared defensible space.",
          "Poor: Very narrow or cluttered fuel zone around home.",
          "Fair: Moderate defensible space.",
          "Good: Well-maintained defensible buffer.",
          "Very Good: Wide, low-fuel defensible space.",
          "Excellent: Fully compliant low-fuel perimeter."
        ]
      },
      {
        name: "Access to Water Supply",
        category: "Suppression",
        description: "Availability of dedicated firefighting water, pumps, and hoses.",
        recommendation: "Install dedicated static water tanks with metal fittings and petrol/diesel pump.",
        criteria: [
          "Very Poor Preparedness: No independent firefighting water supply.",
          "Poor: Very limited tap/hose access only.",
          "Fair: Moderate household water available.",
          "Good: Good tank/mains access with long hoses.",
          "Very Good: Dedicated firefighting supply and pump.",
          "Excellent: Dedicated fire tank, independent pump, and full perimeter hoses."
        ]
      },
      {
        name: "Emergency Escape Routes",
        category: "Safety",
        description: "Clarity, width, and redundancy of evacuation routes.",
        recommendation: "Maintain clear driveways, practice family evacuation plans, and identify two exits.",
        criteria: [
          "Very Poor Preparedness: Single overgrown, blocked exit.",
          "Poor: Limited, narrow, or unclear escape route.",
          "Fair: One clear exit route.",
          "Good: Clear, unobstructed exit route.",
          "Very Good: Multiple clear escape routes.",
          "Excellent: Well-defined, safe dual escape routes and practiced plan."
        ]
      },
      {
        name: "External Wall Material",
        category: "Building",
        description: "Resilience of cladding/walls to radiant heat and flames.",
        recommendation: "Use brick, concrete, or non-combustible cladding and clear combustible storage.",
        criteria: [
          "Very Poor Preparedness: Highly flammable cladding.",
          "Poor: Untreated timber/flammable walls.",
          "Fair: Treated timber or mixed cladding.",
          "Good: Fire-resistant cladding.",
          "Very Good: Highly fire-resistant masonry/fibre-cement.",
          "Excellent: Non-combustible external walls."
        ]
      },
      {
        name: "Window and Door Seals",
        category: "Building",
        description: "Protection against ember entry through gaps and screens.",
        recommendation: "Fit metal ember-mesh screens and draught seals on doors/windows.",
        criteria: [
          "Very Poor Preparedness: Large gaps, no screens, poor seals.",
          "Poor: Minimal sealing; high ember entry risk.",
          "Fair: Moderate sealing.",
          "Good: Good seals and metal flyscreens.",
          "Very Good: Excellent seals and fine metal mesh screens.",
          "Excellent: Ember-proof shutters/screens and airtight seals."
        ]
      },
      {
        name: "Landscaping Maintenance",
        category: "Maintenance",
        description: "Regular mowing, pruning, and removal of fine dead fuel.",
        recommendation: "Keep lawns short, remove dead bark/litter, and separate shrubs from trees.",
        criteria: [
          "Very Poor Preparedness: Overgrown dry weeds/scrub touching house.",
          "Poor: Occasionally maintained.",
          "Fair: Moderately maintained garden.",
          "Good: Regularly mown and pruned.",
          "Very Good: Well-maintained low-fuel landscaping.",
          "Excellent: Minimal fine fuels around entire property."
        ]
      },
      {
        name: "Access to Fire Fighting Equipment",
        category: "Suppression",
        description: "Availability of hoses, buckets, extinguishers, and PPE.",
        recommendation: "Keep extinguishers, metal rakes, cotton/wool PPE, and long hoses ready.",
        criteria: [
          "Very Poor Preparedness: No firefighting equipment on site.",
          "Poor: Minimal tools.",
          "Fair: Basic garden hoses only.",
          "Good: Good hoses, extinguishers, and hand tools.",
          "Very Good: Extensive firefighting kit ready.",
          "Excellent: Fully equipped with pump, sprinklers, and PPE."
        ]
      },
      {
        name: "Community Fire Plan",
        category: "Safety",
        description: "Household Bushfire Survival Plan and neighbourhood coordination.",
        recommendation: "Write and practice a Bushfire Survival Plan with neighbours/brigade.",
        criteria: [
          "Very Poor Preparedness: No survival plan or community awareness.",
          "Poor: Minimal planning.",
          "Fair: Informal plan not practiced.",
          "Good: Written household plan aligned with local alerts.",
          "Very Good: Active participation in community fire plan.",
          "Excellent: Comprehensive, practiced household and neighbourhood plan."
        ]
      },
      {
        name: "Vegetation Type Around Property",
        category: "Site",
        description: "Flammability of surrounding vegetation communities.",
        recommendation: "Reduce ladder fuels and manage boundary fuel loads.",
        criteria: [
          "Very Poor Preparedness: Dense, highly flammable dry eucalypt/heath forest.",
          "Poor: Mixed moderately flammable scrub.",
          "Fair: Open woodland/grassland.",
          "Good: Sparse, well-spaced vegetation.",
          "Very Good: Minimal low-flammability vegetation.",
          "Excellent: Non-flammable/irrigated green buffer."
        ]
      }
    ]
  },

  "bushfire-advanced": {
    id: "bushfire-advanced",
    domainId: "bushfire",
    title: "Home Bushfire Preparedness",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "bushfire-basic",
    accent: "#bf360c",
    reference: "Quantitative Property Bushfire Readiness",
    defaultCount: 6,
    presets: {
      healthy: { "Proximity to Vegetation": 5, "Roof Material": 5, "Gutter Maintenance": 5, "Defensible Space": 5, "Access to Water Supply": 5, "Emergency Escape Routes": 5 },
      degraded: { "Proximity to Vegetation": 0, "Roof Material": 1, "Gutter Maintenance": 0, "Defensible Space": 0, "Access to Water Supply": 1, "Emergency Escape Routes": 1 }
    },
    components: [
      {
        name: "Proximity to Vegetation",
        category: "Site",
        description: "Distance from continuous flammable vegetation (metres).",
        recommendation: "Maintain > 50–100 m separation or actively manage inner fuel zones.",
        criteria: [
          "Very Poor Preparedness: < 10 metres from continuous flammable vegetation.",
          "Poor: 10–20 metres.",
          "Fair: 20–50 metres.",
          "Good: 50–100 metres.",
          "Very Good: > 100 metres.",
          "Excellent: No continuous flammable vegetation nearby."
        ]
      },
      {
        name: "Roof Material",
        category: "Building",
        description: "Roof assembly BAL / ember resistance rating.",
        recommendation: "Install non-combustible metal/tile roof with BAL-compliant sarking.",
        criteria: [
          "Very Poor Preparedness: Highly flammable unsealed material.",
          "Poor: Untreated flammable material.",
          "Fair: Treated flammable material.",
          "Good: Fire-resistant roof.",
          "Very Good: Highly fire-resistant sealed assembly.",
          "Excellent: Non-combustible ember-proof construction."
        ]
      },
      {
        name: "Gutter Maintenance",
        category: "Maintenance",
        description: "Fuel buildup in roof gutters prior to high-fire-danger days.",
        recommendation: "Clear 100% of leaf litter weekly in summer and fit non-combustible guards.",
        criteria: [
          "Very Poor Preparedness: > 75% gutter volume filled with dry debris.",
          "Poor: 40–75% filled.",
          "Fair: 15–40% filled (cleaned occasionally).",
          "Good: < 15% debris (mostly clean).",
          "Very Good: < 5% debris (cleaned regularly).",
          "Excellent: 0% debris or enclosed metal gutter guards."
        ]
      },
      {
        name: "Defensible Space",
        category: "Site",
        description: "Cleared low-fuel asset protection zone around house (metres).",
        recommendation: "Establish at least 20–30 m of managed low-fuel defensible space.",
        criteria: [
          "Very Poor Preparedness: 0 m defensible space.",
          "Poor: < 10 metres defensible space.",
          "Fair: 10–20 metres defensible space.",
          "Good: 20–30 metres defensible space.",
          "Very Good: > 30 metres defensible space.",
          "Excellent: Fully compliant inner + outer asset protection zones."
        ]
      },
      {
        name: "Access to Water Supply",
        category: "Suppression",
        description: "Static firefighting water volume and pump reliability.",
        recommendation: "Provide >= 10,000 L dedicated metal/concrete tank + independent pump.",
        criteria: [
          "Very Poor Preparedness: 0 L dedicated firefighting water.",
          "Poor: Mains only (< 2,000 L backup).",
          "Fair: 2,000–5,000 L accessible.",
          "Good: 5,000–10,000 L with pump/hoses.",
          "Very Good: 10,000–20,000 L dedicated supply.",
          "Excellent: > 20,000 L dedicated fire tank + Storz coupling & pump."
        ]
      },
      {
        name: "Emergency Escape Routes",
        category: "Safety",
        description: "Number, clearance width (>= 4 m), and reliability of exit roads.",
        recommendation: "Trim driveway overhang to >= 4 m vertical/horizontal clearance.",
        criteria: [
          "Very Poor Preparedness: No clear escape route (< 3 m overgrown track).",
          "Poor: Single narrow/vulnerable escape route.",
          "Fair: Single clear exit route.",
          "Good: Clear, maintained >= 4 m wide exit.",
          "Very Good: Two clear, accessible escape directions.",
          "Excellent: Multiple paved, clear routes + early-leave trigger plan."
        ]
      },
      {
        name: "External Wall Material",
        category: "Building",
        description: "Radiant heat resistance of external cladding.",
        recommendation: "Upgrade exposed walls to masonry, AAC, or fibre-cement.",
        criteria: [
          "Very Poor Preparedness: Highly flammable external cladding.",
          "Poor: Untreated flammable timber.",
          "Fair: Fire-retardant treated timber.",
          "Good: Fire-resistant cladding.",
          "Very Good: Highly fire-resistant masonry/cement.",
          "Excellent: Fully non-combustible envelope."
        ]
      },
      {
        name: "Window and Door Seals",
        category: "Building",
        description: "Gaps (<= 2 mm) and bronze/stainless steel mesh (<= 2 mm aperture).",
        recommendation: "Ensure all external doors/vents have <= 2 mm gaps and metal ember mesh.",
        criteria: [
          "Very Poor Preparedness: Gaps > 10 mm; no ember screens.",
          "Poor: Gaps 5–10 mm; plastic screens.",
          "Fair: Gaps 3–5 mm; partial metal screening.",
          "Good: Gaps 2–3 mm; metal screens.",
          "Very Good: Gaps <= 2 mm; bronze/stainless ember mesh.",
          "Excellent: BAL-40/FZ shutters, toughened glass, and airtight seals."
        ]
      },
      {
        name: "Landscaping Maintenance",
        category: "Maintenance",
        description: "Fine fuel load (grass height < 10 cm, bark/litter depth).",
        recommendation: "Keep grass < 10 cm within 20 m of buildings and eliminate bark mulch.",
        criteria: [
          "Very Poor Preparedness: Grass > 30 cm, heavy dead litter against walls.",
          "Poor: Grass 20–30 cm, infrequent maintenance.",
          "Fair: Grass 10–20 cm.",
          "Good: Grass < 10 cm, regular pruning.",
          "Very Good: Grass < 5 cm, inorganic mulch near walls.",
          "Excellent: Zero fine fuels within inner zone."
        ]
      },
      {
        name: "Access to Fire Fighting Equipment",
        category: "Suppression",
        description: "Readiness of fire-rated hoses, extinguishers, pump, and PPE.",
        recommendation: "Service pump monthly in summer and test reach around all 4 walls.",
        criteria: [
          "Very Poor Preparedness: 0 firefighting items.",
          "Poor: Minimal basic items.",
          "Fair: Basic hoses only (partial reach).",
          "Good: Hoses reaching all walls + extinguishers.",
          "Very Good: Independent pump + full hoses + PPE.",
          "Excellent: Tested pump, roof/perimeter sprinklers, and full PPE kit."
        ]
      },
      {
        name: "Community Fire Plan",
        category: "Safety",
        description: "Documented Bushfire Survival Plan & trigger thresholds.",
        recommendation: "Set clear Fire Danger Rating triggers (e.g. Extreme/Catastrophic = leave early).",
        criteria: [
          "Very Poor Preparedness: No plan or triggers.",
          "Poor: Minimal awareness.",
          "Fair: Basic unwritten plan.",
          "Good: Written household survival plan.",
          "Very Good: Written plan + active neighbourhood phone tree.",
          "Excellent: Practiced household & community fire plan with clear leave triggers."
        ]
      },
      {
        name: "Vegetation Type Around Property",
        category: "Site",
        description: "Surrounding fuel structure and canopy/scrub density.",
        recommendation: "Manage boundary understorey to break vertical ladder fuels.",
        criteria: [
          "Very Poor Preparedness: Dense, continuous flammable forest/heath.",
          "Poor: Mixed moderately flammable scrub.",
          "Fair: Open woodland/grassland with scattered trees.",
          "Good: Sparse, well-spaced vegetation.",
          "Very Good: Minimal low-fuel vegetation.",
          "Excellent: Cleared/irrigated non-flammable perimeter."
        ]
      }
    ]
  }
});
