window.ECO_DOMAINS = [
  {
    domainId: "coastal",
    title: "Coastal Ecosystem Health",
    category: "Aquatic & Marine",
    reference: "Tasmanian Coastal Works Manual",
    accent: "#1e88e5",
    summary: "Evaluate coastal vegetation, erosion, water quality, and climate resilience.",
    tiers: {
      basic: "coastal-basic",
      advanced: "coastal-advanced"
    }
  },
  {
    domainId: "soil",
    title: "Soil Health Assessment",
    category: "Terrestrial & Vegetation",
    reference: "Metric Soil Health Indicators",
    accent: "#8B4513",
    summary: "Assess soil pH, organic matter, nutrients, compaction (kPa), moisture, and biota.",
    tiers: {
      basic: "soil-basic",
      advanced: "soil-advanced"
    }
  }
  // Add the remaining 12 domains here:
  // ecosystem (basic + advanced), farm (basic + advanced),
  // riparian (basic + advanced), forest (basic + advanced),
  // eia (basic + advanced), freshwater (advanced), marine (advanced),
  // wetland (basic), biosecurity (basic), alpine (basic),
  // grassland (basic), bushfire (advanced)
];

window.ECO_TOOLS = {
  "coastal-basic": {
    id: "coastal-basic",
    domainId: "coastal",
    title: "Coastal Ecosystem Health",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "coastal-advanced",
    accent: "#1e88e5",
    reference: "Tasmanian Coastal Works Manual",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 4, "Fauna Presence": 4, "Invasive Species": 5, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 1, "Water Quality": 2, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 2, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Measures the variety of native plant species within the coastal zone.",
        recommendation: "Increase coastal habitat variety and protect native dune/foreshore species.",
        criteria: [
          "Very Poor: Very few plant species present, indicating a highly degraded ecosystem.",
          "Poor: Low plant diversity, with only a few species dominating.",
          "Fair: Moderate plant diversity, with some species underrepresented.",
          "Good: High plant diversity, with a balanced representation of species.",
          "Very Good: Very high plant diversity, indicating a healthy, resilient ecosystem.",
          "Excellent: Exceptional plant diversity, with a wide variety of species thriving."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Assesses general clarity, odour, and pollution indicators in coastal waters.",
        recommendation: "Reduce runoff/pollution sources and improve stormwater management.",
        criteria: [
          "Very Poor: Very poor water quality with obvious pollutants or algal blooms.",
          "Poor: Poor water quality with noticeable turbidity or runoff.",
          "Fair: Moderate water quality with occasional pollution impacts.",
          "Good: Good water quality with low pollutant signs.",
          "Very Good: Very good water quality with minimal disturbance.",
          "Excellent: Clear, clean water with no detectable pollution."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Evaluates the presence of key coastal birds, invertebrates, and fauna.",
        recommendation: "Protect foraging/nesting sites and reduce disturbance from pets or vehicles.",
        criteria: [
          "Very Poor: Very few key animal species present.",
          "Poor: Low presence of key animal species.",
          "Fair: Moderate presence, some expected guilds missing.",
          "Good: Good presence with balanced representation.",
          "Very Good: Very good presence indicating healthy food webs.",
          "Excellent: Exceptional presence with diverse native fauna thriving."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Monitors the spread of coastal weeds (e.g., marram grass, sea spurge) and pests.",
        recommendation: "Implement targeted weed control and early-detection monitoring.",
        criteria: [
          "Very Poor: High spread of invasive species severely impacting native habitat.",
          "Poor: Significant presence causing noticeable harm.",
          "Fair: Moderate presence with localized impacts.",
          "Good: Low presence with minimal impact.",
          "Very Good: Very low presence with negligible impact.",
          "Excellent: No invasive species observed."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Assesses cover, recruitment, and condition of coastal vegetation.",
        recommendation: "Support dune stabilization with native plantings and limit trampling.",
        criteria: [
          "Very Poor: Very poor vegetation cover and low vitality.",
          "Poor: Sparse cover and stressed plants.",
          "Fair: Moderate cover and acceptable vitality.",
          "Good: Good cover and healthy recruitment.",
          "Very Good: Dense, vigorous native coastal vegetation.",
          "Excellent: Optimal cover, structure, and natural regeneration."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Evaluates physical disturbance from tracks, litter, vehicles, or clearing.",
        recommendation: "Define formal beach access tracks, signage, and buffer zones.",
        criteria: [
          "Very Poor: Severe disturbance from unmanaged access, litter, or clearing.",
          "Poor: Significant disturbance causing visible degradation.",
          "Fair: Moderate disturbance with localized impacts.",
          "Good: Low disturbance with managed access.",
          "Very Good: Minimal human disturbance.",
          "Excellent: Well-protected foreshore with no visible degradation."
        ]
      },
      {
        name: "Erosion and Sedimentation",
        category: "Physical",
        description: "Observes dune blowouts, bank slumping, and sediment instability.",
        recommendation: "Install brush matting, dune fencing, and revegetate blowouts.",
        criteria: [
          "Very Poor: Severe active erosion and destabilized dunes.",
          "Poor: Significant erosion affecting large sections.",
          "Fair: Moderate localized erosion.",
          "Good: Minor erosion with stable primary dunes.",
          "Very Good: Very stable profile with natural sand cycling.",
          "Excellent: No unmanaged erosion issues."
        ]
      }
    ]
  },

  "coastal-advanced": {
    id: "coastal-advanced",
    domainId: "coastal",
    title: "Coastal Ecosystem Health",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "coastal-basic",
    accent: "#1565c0",
    reference: "Tasmanian Coastal Works Manual",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 4, "Fauna Presence": 4, "Invasive Species": 5, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 1, "Water Quality": 1, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 1, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Native plant species richness across coastal zones.",
        recommendation: "Conduct transect surveys and enrich underrepresented coastal strata.",
        criteria: [
          "Very Poor: < 5 native plant species present.",
          "Poor: 5–10 native plant species present.",
          "Fair: 11–20 native plant species present.",
          "Good: 21–30 native plant species present.",
          "Very Good: 31–40 native plant species present.",
          "Excellent: > 40 native plant species present."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Measured via Dissolved Oxygen (mg/L), pH, and Turbidity (NTU).",
        recommendation: "Target stormwater nutrient/sediment trapping before coastal discharge.",
        criteria: [
          "Very Poor: DO < 2 mg/L, pH < 5 or > 9, turbidity > 100 NTU.",
          "Poor: DO 2–4 mg/L, pH 5–6 or 8–9, turbidity 50–100 NTU.",
          "Fair: DO 4–6 mg/L, pH 6–7 or 7–8, turbidity 25–50 NTU.",
          "Good: DO 6–8 mg/L, pH 7–8, turbidity 10–25 NTU.",
          "Very Good: DO 8–10 mg/L, pH 7.5–8.0, turbidity 5–10 NTU.",
          "Excellent: DO > 10 mg/L, pH 7.5–8.5, turbidity < 5 NTU."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Count of indicator coastal fauna species recorded.",
        recommendation: "Establish seasonal shorebird/fauna monitoring and predator control.",
        criteria: [
          "Very Poor: < 5 key animal species present.",
          "Poor: 5–10 key animal species present.",
          "Fair: 11–20 key animal species present.",
          "Good: 21–30 key animal species present.",
          "Very Good: 31–40 key animal species present.",
          "Excellent: > 40 key animal species present."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Percentage of surveyed coastal area occupied by invasive weeds.",
        recommendation: "Prioritize containment lines and follow-up herbicide/manual removal.",
        criteria: [
          "Very Poor: Invasive species cover > 50% of area.",
          "Poor: Invasive species cover 30–50% of area.",
          "Fair: Invasive species cover 20–30% of area.",
          "Good: Invasive species cover 10–20% of area.",
          "Very Good: Invasive species cover 5–10% of area.",
          "Excellent: Invasive species cover < 5% of area."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Percentage projective foliage cover and vitality.",
        recommendation: "Revegetate bare foreshore patches using local provenance stock.",
        criteria: [
          "Very Poor: Vegetation cover < 20%.",
          "Poor: Vegetation cover 20–40%.",
          "Fair: Vegetation cover 40–60%.",
          "Good: Vegetation cover 60–80%.",
          "Very Good: Vegetation cover 80–90%.",
          "Excellent: Vegetation cover > 90%."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Estimated % of foreshore habitat degraded by infrastructure or access.",
        recommendation: "Formalize boardwalks/fencing and enforce buffer setbacks.",
        criteria: [
          "Very Poor: > 50% habitat degradation.",
          "Poor: 30–50% habitat degradation.",
          "Fair: 20–30% habitat degradation.",
          "Good: 10–20% habitat degradation.",
          "Very Good: 5–10% habitat degradation.",
          "Excellent: < 5% habitat degradation."
        ]
      },
      {
        name: "Erosion and Sedimentation",
        category: "Physical",
        description: "Percentage of shoreline/dune area showing active erosion.",
        recommendation: "Apply soft-engineering stabilization per TAS Coastal Works Manual.",
        criteria: [
          "Very Poor: Severe erosion affecting > 50% of area.",
          "Poor: High erosion affecting 30–50% of area.",
          "Fair: Moderate erosion affecting 20–30% of area.",
          "Good: Low erosion affecting 10–20% of area.",
          "Very Good: Very low erosion affecting 5–10% of area.",
          "Excellent: Minimal erosion (< 5% of area)."
        ]
      }
    ]
  },

  "soil-basic": {
    id: "soil-basic",
    domainId: "soil",
    title: "Soil Health Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "soil-advanced",
    accent: "#8B4513",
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
        description: "General pH balance affecting nutrient availability.",
        recommendation: "Test soil pH and apply agricultural lime (raise) or elemental sulfur (lower).",
        criteria: [
          "Very Poor: Extreme acidity or alkalinity severely limiting plant growth.",
          "Poor: Suboptimal pH causing noticeable nutrient lock-up.",
          "Fair: Slightly outside ideal range.",
          "Good: Balanced pH supporting most plants.",
          "Very Good: Optimal pH for microbial and plant activity.",
          "Excellent: Ideal neutral-to-target pH with full nutrient availability."
        ]
      },
      {
        name: "Organic Matter",
        category: "Structure",
        description: "Visible dark humus, litter layer, and organic inputs.",
        recommendation: "Incorporate compost, cover crops, or organic mulches.",
        criteria: [
          "Very Poor: Pale, crusted soil with almost no organic matter.",
          "Poor: Low organic matter and weak aggregation.",
          "Fair: Moderate organic matter.",
          "Good: Dark topsoil with good crumb structure.",
          "Very Good: Rich organic content and stable aggregates.",
          "Excellent: Abundant organic matter supporting high fertility."
        ]
      },
      {
        name: "Nutrient Levels",
        category: "Chemistry",
        description: "Availability of N, P, K and absence of deficiency symptoms.",
        recommendation: "Apply balanced organic amendments or targeted fertilizers based on soil tests.",
        criteria: [
          "Very Poor: Severe nutrient deficiency stunting vegetation.",
          "Poor: Low nutrient levels limiting growth.",
          "Fair: Moderate fertility with minor deficiencies.",
          "Good: Balanced nutrients supporting steady growth.",
          "Very Good: High fertility without excess runoff risk.",
          "Excellent: Optimal, well-buffered nutrient status."
        ]
      },
      {
        name: "Soil Compaction",
        category: "Physical",
        description: "Ease of root penetration and water infiltration.",
        recommendation: "Reduce heavy traffic on wet soil and use deep-rooted cover crops/aeration.",
        criteria: [
          "Very Poor: Hardpan/surface crusting preventing root growth and infiltration.",
          "Poor: High compaction limiting roots.",
          "Fair: Moderate compaction in topsoil.",
          "Good: Friable soil with good infiltration.",
          "Very Good: Loose, well-aerated structure.",
          "Excellent: Zero compaction; effortless infiltration and deep rooting."
        ]
      },
      {
        name: "Soil Moisture",
        category: "Physical",
        description: "Soil water retention without waterlogging.",
        recommendation: "Use surface mulch to retain moisture and improve drainage if waterlogged.",
        criteria: [
          "Very Poor: Bone-dry or chronically waterlogged.",
          "Poor: Rapid drying or poor drainage.",
          "Fair: Moderate moisture retention.",
          "Good: Moist, well-drained conditions.",
          "Very Good: Consistent plant-available moisture.",
          "Excellent: Optimal moisture balance for roots and microbes."
        ]
      },
      {
        name: "Soil Biota",
        category: "Biology",
        description: "Presence of earthworms, fungi, and decomposer activity.",
        recommendation: "Minimize broad-spectrum pesticides/tillage and maintain organic mulch.",
        criteria: [
          "Very Poor: Virtually no visible earthworms or decomposer activity.",
          "Poor: Low biological activity.",
          "Fair: Moderate presence of earthworms and litter breakdown.",
          "Good: Healthy earthworm and microbial activity.",
          "Very Good: Abundant soil fauna and active nutrient cycling.",
          "Excellent: Thriving, diverse soil food web."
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
    accent: "#6d360d",
    reference: "Metric Soil Health Indicators",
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
        recommendation: "Amend with lime or sulfur to target pH 6.0–7.2 depending on vegetation.",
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
        recommendation: "Increase organic matter above 3% using compost, biochar, or residue retention.",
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
        recommendation: "Balance N-P-K inputs via precision soil testing and organic amendments.",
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
        description: "Penetration resistance measured in kilopascals (kPa).",
        recommendation: "Alleviate compaction > 2000 kPa via controlled traffic and deep ripping/cover crops.",
        criteria: [
          "Very Poor: > 3000 kPa.",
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
        description: "Volumetric water content (%).",
        recommendation: "Adjust irrigation scheduling and mulch depth to stay within 20–30% VWC.",
        criteria: [
          "Very Poor: < 10% or > 40% VWC.",
          "Poor: 10–15% or 35–40% VWC.",
          "Fair: 15–20% or 30–35% VWC.",
          "Good: 20–25% or 25–30% VWC.",
          "Very Good: 25–30% VWC.",
          "Excellent: 25–27% VWC (optimal field capacity)."
        ]
      },
      {
        name: "Soil Biota",
        category: "Biology",
        description: "Earthworm density (individuals per cubic meter).",
        recommendation: "Boost organic inputs and reduce soil disturbance to support > 500/m³.",
        criteria: [
          "Very Poor: < 176 earthworms/m³.",
          "Poor: 176–353 earthworms/m³.",
          "Fair: 353–529 earthworms/m³.",
          "Good: 529–706 earthworms/m³.",
          "Very Good: 706–883 earthworms/m³.",
          "Excellent: > 883 earthworms/m³."
        ]
      }
    ]
  }
};
