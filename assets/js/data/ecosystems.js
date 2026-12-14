window.registerEcoTools({
  // =========================================================
  // 6. ECOSYSTEM HEALTH (Basic + Advanced)
  // =========================================================
  "ecosystem-basic": {
    id: "ecosystem-basic",
    domainId: "ecosystem",
    title: "Ecosystem Health Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "ecosystem-advanced",
    accent: "#2e7d32",
    reference: "Introductory Ecosystem Condition Indicators",
    defaultCount: 6,
    presets: {
      healthy: { "Species Diversity": 5, "Ecosystem Connectivity": 4, "Water Availability": 5, "Fauna Presence": 4, "Invasive Species": 5, "Soil Quality": 5 },
      degraded: { "Species Diversity": 1, "Ecosystem Connectivity": 1, "Water Availability": 2, "Fauna Presence": 1, "Invasive Species": 1, "Soil Quality": 2 }
    },
    components: [
      {
        name: "Species Diversity",
        category: "Biodiversity",
        description: "Measures the variety of plant and animal species within the ecosystem.",
        recommendation: "Increase habitat heterogeneity and protect threatened native species.",
        criteria: [
          "Very Poor: Very few species present, indicating a highly degraded ecosystem.",
          "Poor: Low species diversity, with only a few tolerant species dominating.",
          "Fair: Moderate species diversity, with some functional groups underrepresented.",
          "Good: High species diversity, with a balanced representation of species.",
          "Very Good: Very high species diversity, indicating a healthy, resilient ecosystem.",
          "Excellent: Exceptional species diversity, with a wide variety of native species thriving."
        ]
      },
      {
        name: "Ecosystem Connectivity",
        category: "Habitat",
        description: "Assesses habitat connectivity versus fragmentation across the landscape.",
        recommendation: "Create vegetated wildlife corridors and reconnect isolated habitat patches.",
        criteria: [
          "Very Poor: Highly fragmented habitats with little to no connectivity.",
          "Poor: Fragmented habitats with limited dispersal corridors.",
          "Fair: Some connectivity between patches, though barriers remain.",
          "Good: Good connectivity with minor localized fragmentation.",
          "Very Good: Very good connectivity with minimal barriers.",
          "Excellent: Well-connected habitat network supporting natural dispersal."
        ]
      },
      {
        name: "Water Availability",
        category: "Resources",
        description: "Evaluates the availability and general quality of surface water sources.",
        recommendation: "Protect water sources from runoff and implement water conservation practices.",
        criteria: [
          "Very Poor: Very limited water availability, with poor quality.",
          "Poor: Limited water availability, with suboptimal quality.",
          "Fair: Moderate water availability, with acceptable quality.",
          "Good: Good water availability, with good quality.",
          "Very Good: Very good water availability, with high quality.",
          "Excellent: Abundant, clean water sources supporting ecosystem processes."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Tracks the presence and condition of key native animal species.",
        recommendation: "Protect shelter/breeding sites and reduce disturbance or predation pressure.",
        criteria: [
          "Very Poor: Very few key animal species present.",
          "Poor: Low presence of key animal species, with some struggling.",
          "Fair: Moderate presence, with several guilds underrepresented.",
          "Good: Good presence of key animal species with balanced representation.",
          "Very Good: Very good fauna presence indicating strong food webs.",
          "Excellent: Exceptional presence with diverse native fauna thriving."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Monitors the spread and impact of non-native weeds and pest animals.",
        recommendation: "Manage and monitor invasive species populations using targeted control.",
        criteria: [
          "Very Poor: High impact and spread of invasive species severely degrading habitat.",
          "Poor: Significant presence of invasive species causing noticeable harm.",
          "Fair: Moderate presence of invasive species with localized impact.",
          "Good: Low presence of invasive species with minimal impact.",
          "Very Good: Very low presence with negligible impact.",
          "Excellent: No invasive species detected."
        ]
      },
      {
        name: "Soil Quality",
        category: "Resources",
        description: "Assesses general soil structure, litter cover, organic matter, and erosion.",
        recommendation: "Adopt sustainable groundcover management and prevent soil compaction/erosion.",
        criteria: [
          "Very Poor: Severely degraded, bare, compacted, or eroded soil.",
          "Poor: Poor soil structure with low organic litter.",
          "Fair: Moderate soil health with acceptable cover.",
          "Good: Good soil structure, litter layer, and biological activity.",
          "Very Good: Very good soil fertility and intact organic horizon.",
          "Excellent: Rich, stable, uncompacted soil supporting full ecosystem function."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Measures the variety and condition of microhabitats (hollows, logs, understorey).",
        recommendation: "Retain fallen timber, hollow-bearing trees, and multi-layered understorey.",
        criteria: [
          "Very Poor: Very limited habitat complexity and poor quality.",
          "Poor: Limited microhabitats with suboptimal structure.",
          "Fair: Moderate habitat availability.",
          "Good: Good variety and quality of habitat features.",
          "Very Good: Very good structural diversity and habitat quality.",
          "Excellent: Exceptional, intact habitat mosaic."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Evaluates land clearing, pollution, dumping, and off-track disturbance.",
        recommendation: "Promote sustainable land use, buffer zones, and waste/runoff control.",
        criteria: [
          "Very Poor: Severe human disturbance degrading most of the site.",
          "Poor: Significant negative human impacts visible.",
          "Fair: Moderate human impact with localized disturbance.",
          "Good: Low human impact with minimal harm.",
          "Very Good: Very low human impact.",
          "Excellent: Well-protected site with no detrimental human impact."
        ]
      },
      {
        name: "Vegetation Cover",
        category: "Habitat",
        description: "Assesses overall native plant cover and structural health.",
        recommendation: "Plant local native species and prevent unnecessary clearing.",
        criteria: [
          "Very Poor: Very sparse vegetation cover and poor vigour.",
          "Poor: Limited vegetation cover with patchy health.",
          "Fair: Moderate vegetation cover.",
          "Good: Good native cover and healthy growth.",
          "Very Good: Very good cover and strong regeneration.",
          "Excellent: Dense, healthy native vegetation cover."
        ]
      }
    ]
  },

  "ecosystem-advanced": {
    id: "ecosystem-advanced",
    domainId: "ecosystem",
    title: "Ecosystem Health Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "ecosystem-basic",
    accent: "#1b5e20",
    reference: "Quantitative Ecosystem Metrics",
    defaultCount: 6,
    presets: {
      healthy: { "Species Diversity": 5, "Ecosystem Connectivity": 4, "Water Availability": 5, "Fauna Presence": 5, "Invasive Species": 4, "Soil Quality": 5 },
      degraded: { "Species Diversity": 1, "Ecosystem Connectivity": 1, "Water Availability": 1, "Fauna Presence": 1, "Invasive Species": 1, "Soil Quality": 1 }
    },
    components: [
      {
        name: "Species Diversity",
        category: "Biodiversity",
        description: "Total native species richness recorded in site surveys.",
        recommendation: "Establish seasonal species inventories and restore underrepresented guilds.",
        criteria: [
          "Very Poor: < 10 species present.",
          "Poor: 10–20 species present.",
          "Fair: 21–30 species present.",
          "Good: 31–40 species present.",
          "Very Good: 41–50 species present.",
          "Excellent: > 50 species present."
        ]
      },
      {
        name: "Ecosystem Connectivity",
        category: "Habitat",
        description: "Estimated % habitat fragmentation across the focal landscape.",
        recommendation: "Restore corridor links to reduce fragmentation below 20%.",
        criteria: [
          "Very Poor: > 80% habitat fragmentation.",
          "Poor: 61–80% habitat fragmentation.",
          "Fair: 41–60% habitat fragmentation.",
          "Good: 21–40% habitat fragmentation.",
          "Very Good: 10–20% habitat fragmentation.",
          "Excellent: < 10% habitat fragmentation."
        ]
      },
      {
        name: "Water Availability",
        category: "Resources",
        description: "Percentage of site water sources that are clean and ecologically available.",
        recommendation: "Protect riparian/wetland buffers and mitigate catchment contamination.",
        criteria: [
          "Very Poor: < 10% of water sources clean and available.",
          "Poor: 10–30% clean and available.",
          "Fair: 31–50% clean and available.",
          "Good: 51–70% clean and available.",
          "Very Good: 71–90% clean and available.",
          "Excellent: > 90% of water sources clean and available."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Percentage of expected key regional fauna species present.",
        recommendation: "Protect critical breeding habitats and manage introduced predators.",
        criteria: [
          "Very Poor: < 10% of key species present.",
          "Poor: 10–30% of key species present.",
          "Fair: 31–50% of key species present.",
          "Good: 51–70% of key species present.",
          "Very Good: 71–90% of key species present.",
          "Excellent: > 90% of key species present."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Percentage of ecosystem area affected by invasive species.",
        recommendation: "Enforce containment boundaries and targeted eradication below 10% cover.",
        criteria: [
          "Very Poor: > 80% of area affected by invasive species.",
          "Poor: 61–80% affected.",
          "Fair: 41–60% affected.",
          "Good: 21–40% affected.",
          "Very Good: 10–20% affected.",
          "Excellent: < 10% of area affected."
        ]
      },
      {
        name: "Soil Quality",
        category: "Resources",
        description: "Measured via soil pH, organic matter (%), and nutrient balance.",
        recommendation: "Maintain groundcover, build organic matter > 3%, and avoid chemical imbalance.",
        criteria: [
          "Very Poor: pH < 4.5 or > 8.8, organic matter < 1%, severely depleted nutrients.",
          "Poor: pH 4.5–5.2 or 8.2–8.8, organic matter 1–2%, low nutrients.",
          "Fair: pH 5.3–5.8 or 7.6–8.2, organic matter 2–3%, moderate nutrients.",
          "Good: pH 5.9–6.4 or 7.2–7.6, organic matter 3–4%, good nutrients.",
          "Very Good: pH 6.4–6.8, organic matter 4–5%, high fertility.",
          "Excellent: pH 6.5–7.2, organic matter > 5%, well-balanced nutrients."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Percentage of expected habitat types intact and in good condition.",
        recommendation: "Protect remnant patches and actively restore degraded structural layers.",
        criteria: [
          "Very Poor: < 10% of habitat types available in good condition.",
          "Poor: 10–30% in good condition.",
          "Fair: 31–50% in good condition.",
          "Good: 51–70% in good condition.",
          "Very Good: 71–90% in good condition.",
          "Excellent: > 90% of habitat types in good condition."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Percentage of site negatively impacted by clearing, tracks, or pollution.",
        recommendation: "Establish exclusion buffers and manage access routes.",
        criteria: [
          "Very Poor: > 80% of area negatively impacted.",
          "Poor: 61–80% negatively impacted.",
          "Fair: 41–60% negatively impacted.",
          "Good: 21–40% negatively impacted.",
          "Very Good: 10–20% negatively impacted.",
          "Excellent: < 10% of area impacted."
        ]
      },
      {
        name: "Vegetation Cover",
        category: "Habitat",
        description: "Percentage native vegetation cover across survey plots.",
        recommendation: "Implement assisted natural regeneration or native tube-stock planting.",
        criteria: [
          "Very Poor: < 10% vegetation cover.",
          "Poor: 10–30% vegetation cover.",
          "Fair: 31–50% vegetation cover.",
          "Good: 51–70% vegetation cover.",
          "Very Good: 71–90% vegetation cover.",
          "Excellent: > 90% vegetation cover."
        ]
      }
    ]
  },

  // =========================================================
  // 7. FOREST HEALTH (Basic + Advanced)
  // =========================================================
  "forest-basic": {
    id: "forest-basic",
    domainId: "forest",
    title: "Forest Health Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "forest-advanced",
    accent: "#4b5320",
    reference: "Introductory Forest Health Indicators",
    defaultCount: 6,
    presets: {
      healthy: { "Tree Density": 5, "Canopy Cover": 4, "Biodiversity": 5, "Invasive Species": 5, "Soil Health": 4, "Human Impact": 4 },
      degraded: { "Tree Density": 1, "Canopy Cover": 2, "Biodiversity": 1, "Invasive Species": 1, "Soil Health": 2, "Human Impact": 1 }
    },
    components: [
      {
        name: "Tree Density",
        category: "Structure",
        description: "Measures the density and age-class spacing of trees within the forest.",
        recommendation: "Encourage natural regeneration or plant native tree species in sparse areas.",
        criteria: [
          "Very Poor: Very low tree density, indicating a highly degraded forest.",
          "Poor: Low tree density, with sparse tree cover.",
          "Fair: Moderate tree density, with some areas underrepresented.",
          "Good: High tree density, with a balanced distribution of trees.",
          "Very Good: Very high tree density, indicating a healthy, resilient forest.",
          "Excellent: Exceptional tree density with multiple age classes thriving."
        ]
      },
      {
        name: "Canopy Cover",
        category: "Structure",
        description: "Assesses the continuity and health of the upper forest canopy.",
        recommendation: "Promote healthy crown growth and reduce canopy gaps/dieback stressors.",
        criteria: [
          "Very Poor: Very low canopy cover with large open gaps.",
          "Poor: Low canopy cover with noticeable gaps or dieback.",
          "Fair: Moderate canopy cover with some gaps.",
          "Good: Good canopy cover with few gaps.",
          "Very Good: Very good canopy cover with minimal gaps.",
          "Excellent: Dense, healthy canopy appropriate to the forest type."
        ]
      },
      {
        name: "Biodiversity",
        category: "Biodiversity",
        description: "Evaluates the variety of understorey plants, fungi, and forest fauna.",
        recommendation: "Protect multi-storey habitats, tree hollows, and coarse woody debris.",
        criteria: [
          "Very Poor: Very few species present, indicating a highly degraded forest.",
          "Poor: Low biodiversity with only a few species dominating.",
          "Fair: Moderate biodiversity with some guilds underrepresented.",
          "Good: High biodiversity with balanced representation.",
          "Very Good: Very high biodiversity indicating strong forest resilience.",
          "Excellent: Exceptional forest biodiversity thriving across all strata."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Monitors invasive weeds, feral browsers, and forest pathogens.",
        recommendation: "Manage weed incursions, feral browsing, and hygiene/biosecurity.",
        criteria: [
          "Very Poor: High impact and spread of invasive species severely affecting the forest.",
          "Poor: Significant presence causing noticeable harm.",
          "Fair: Moderate presence with localized impacts.",
          "Good: Low presence with minimal impact.",
          "Very Good: Very low presence with negligible impact.",
          "Excellent: No invasive species observed."
        ]
      },
      {
        name: "Soil Health",
        category: "Resources",
        description: "Assesses leaf litter, humus layer, moisture, and absence of erosion.",
        recommendation: "Retain leaf litter and downed logs; prevent soil compaction and erosion.",
        criteria: [
          "Very Poor: Bare, compacted, or eroded forest floor.",
          "Poor: Thin litter layer and poor soil condition.",
          "Fair: Moderate litter cover and soil structure.",
          "Good: Healthy litter layer and active soil organisms.",
          "Very Good: Rich humus layer with minimal disturbance.",
          "Excellent: Intact, undisturbed forest soil profile."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Evaluates clearing, firewood harvesting, illegal dumping, and track damage.",
        recommendation: "Restrict vehicle access, protect old-growth trees, and manage trails.",
        criteria: [
          "Very Poor: Severe clearing, logging, pollution, or heavy disturbance.",
          "Poor: Significant disturbance causing noticeable harm.",
          "Fair: Moderate human disturbance.",
          "Good: Low impact with well-managed access.",
          "Very Good: Minimal human disturbance.",
          "Excellent: Well-protected forest with negligible human impact."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Assesses presence of hollows, logs, epiphytes, and varied microhabitats.",
        recommendation: "Retain old-growth habitat trees and fallen logs during management.",
        criteria: [
          "Very Poor: Very limited microhabitats and poor quality.",
          "Poor: Limited habitat availability.",
          "Fair: Moderate habitat availability.",
          "Good: Good structural habitat features.",
          "Very Good: Rich array of forest microhabitats.",
          "Excellent: Exceptional old-growth/complex forest habitat features."
        ]
      }
    ]
  },

  "forest-advanced": {
    id: "forest-advanced",
    domainId: "forest",
    title: "Forest Health Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "forest-basic",
    accent: "#2e3b2d",
    reference: "Quantitative Forest Stand Metrics",
    defaultCount: 6,
    presets: {
      healthy: { "Tree Density": 5, "Canopy Cover": 4, "Biodiversity": 5, "Invasive Species": 5, "Soil Health": 5, "Human Impact": 4 },
      degraded: { "Tree Density": 1, "Canopy Cover": 1, "Biodiversity": 1, "Invasive Species": 1, "Soil Health": 1, "Human Impact": 1 }
    },
    components: [
      {
        name: "Tree Density",
        category: "Structure",
        description: "Measured stem density (trees per hectare).",
        recommendation: "Establish regeneration plots where stem density falls below 100 trees/ha.",
        criteria: [
          "Very Poor: < 20 trees per hectare.",
          "Poor: 20–50 trees per hectare.",
          "Fair: 51–100 trees per hectare.",
          "Good: 101–200 trees per hectare.",
          "Very Good: 201–300 trees per hectare.",
          "Excellent: > 300 trees per hectare."
        ]
      },
      {
        name: "Canopy Cover",
        category: "Structure",
        description: "Measured projected canopy cover (%).",
        recommendation: "Monitor crown dieback and promote gap recruitment.",
        criteria: [
          "Very Poor: < 10% canopy cover.",
          "Poor: 10–25% canopy cover.",
          "Fair: 26–50% canopy cover.",
          "Good: 51–75% canopy cover.",
          "Very Good: 76–90% canopy cover.",
          "Excellent: > 90% canopy cover."
        ]
      },
      {
        name: "Biodiversity",
        category: "Biodiversity",
        description: "Total native plant, vertebrate, and invertebrate species recorded.",
        recommendation: "Protect understorey diversity and retain structural habitat complexity.",
        criteria: [
          "Very Poor: < 10 species present.",
          "Poor: 10–30 species present.",
          "Fair: 31–60 species present.",
          "Good: 61–100 species present.",
          "Very Good: 101–150 species present.",
          "Excellent: > 150 species present."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Percentage of forest area occupied by invasive species.",
        recommendation: "Target weed infestations above 5% cover with staged control.",
        criteria: [
          "Very Poor: Invasive species cover > 50% of area.",
          "Poor: Invasive species cover 25–50% of area.",
          "Fair: Invasive species cover 10–24% of area.",
          "Good: Invasive species cover 5–9% of area.",
          "Very Good: Invasive species cover 1–4% of area.",
          "Excellent: Invasive species cover < 1% of area."
        ]
      },
      {
        name: "Soil Health",
        category: "Resources",
        description: "Measured via soil pH, organic matter (%), and nutrient balance.",
        recommendation: "Prevent compaction/erosion and retain organic litter inputs.",
        criteria: [
          "Very Poor: pH < 5.0 or > 8.5, organic matter < 1%, severe nutrient deficiency.",
          "Poor: pH 5.0–5.5 or 8.0–8.5, organic matter 1–2%, moderate deficiency.",
          "Fair: pH 5.6–6.0 or 7.5–8.0, organic matter 2–3%, slight deficiency.",
          "Good: pH 6.1–6.5 or 7.0–7.5, organic matter 3–4%, optimal nutrients.",
          "Very Good: pH 6.5–7.0, organic matter 4–5%, high fertility.",
          "Excellent: pH 6.5–7.0, organic matter > 5%, well-balanced nutrients."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Intensity of logging, pollution, and recreational track disturbance.",
        recommendation: "Enforce track hygiene (Phytophthora washdown) and buffer zones.",
        criteria: [
          "Very Poor: Extensive logging, severe pollution, heavy foot/vehicle traffic.",
          "Poor: Significant logging, moderate pollution, noticeable traffic.",
          "Fair: Moderate logging, minor pollution, occasional traffic.",
          "Good: Limited disturbance, minimal pollution, rare traffic.",
          "Very Good: Minimal disturbance, negligible pollution, very rare traffic.",
          "Excellent: No logging, no pollution, protected minimal-impact site."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Percentage of expected forest habitat types in optimal condition.",
        recommendation: "Protect mature hollow-bearing trees and restore degraded stands.",
        criteria: [
          "Very Poor: < 20% of habitat types in optimal condition.",
          "Poor: 20–40% in optimal condition.",
          "Fair: 41–60% in optimal condition.",
          "Good: 61–80% in optimal condition.",
          "Very Good: 81–90% in optimal condition.",
          "Excellent: > 90% of habitat types in optimal condition."
        ]
      }
    ]
  },

  // =========================================================
  // 8. ALPINE HEATHLAND ASSESSMENT (Basic + Advanced)
  // =========================================================
  "alpine-basic": {
    id: "alpine-basic",
    domainId: "alpine",
    title: "Alpine Heathland Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "alpine-advanced",
    accent: "#00695c",
    reference: "From Forest to Fjaeldmark (Tasmania)",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 5, "Fauna Presence": 4, "Invasive Species": 5, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 2, "Water Quality": 2, "Fauna Presence": 1, "Invasive Species": 2, "Vegetation Health": 1, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Variety of alpine shrubs, cushion plants, sedges, and herbs.",
        recommendation: "Protect sensitive cushion and conifer communities from trampling and fire.",
        criteria: [
          "Very Poor: Very few plant species present, indicating a highly degraded heathland.",
          "Poor: Low plant diversity, with only a few hardy species dominating.",
          "Fair: Moderate plant diversity, with sensitive species underrepresented.",
          "Good: High plant diversity with balanced representation.",
          "Very Good: Very high plant diversity indicating a resilient alpine community.",
          "Excellent: Exceptional diversity including intact sensitive alpine flora."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Clarity and cleanliness of alpine tarns, streams, and soakages.",
        recommendation: "Prevent peat disturbance and track runoff entering alpine tarns.",
        criteria: [
          "Very Poor: Very poor water quality with high turbidity or contamination.",
          "Poor: Poor water quality with noticeable sediment/pollutants.",
          "Fair: Moderate water quality with minor runoff.",
          "Good: Good, clean alpine water quality.",
          "Very Good: Very clear, cold, unpolluted alpine water.",
          "Excellent: Pristine alpine water with no detectable pollutants."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Presence of alpine reptiles, birds, mammals, and invertebrates.",
        recommendation: "Protect boulderfields, heath cover, and tarn breeding sites.",
        criteria: [
          "Very Poor: Very few key alpine animal species present.",
          "Poor: Low presence of key fauna.",
          "Fair: Moderate presence with some guilds missing.",
          "Good: Good presence with balanced representation.",
          "Very Good: Very good fauna presence.",
          "Excellent: Exceptional native alpine fauna diversity."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Presence of alpine weeds, feral herbivores/rabbits, or Phytophthora.",
        recommendation: "Enforce boot/gear washdown hygiene and control pest animals early.",
        criteria: [
          "Very Poor: High spread of invasive species or pathogens severely affecting heathland.",
          "Poor: Significant presence causing noticeable damage.",
          "Fair: Moderate presence with localized impacts.",
          "Good: Low presence with minimal impact.",
          "Very Good: Very low presence with negligible impact.",
          "Excellent: No invasive species or pathogen signs detected."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Vigour, integrity, and absence of dieback or fire scarring in alpine heath.",
        recommendation: "Maintain strict fire exclusion and protect slow-growing alpine shrubs.",
        criteria: [
          "Very Poor: Severe dieback, fire scarring, or bare peat exposure.",
          "Poor: Poor vegetation health and suboptimal cover.",
          "Fair: Moderate vegetation health with localized stress.",
          "Good: Good cover and healthy cushion/shrub growth.",
          "Very Good: Very good vitality and intact structure.",
          "Excellent: Thriving, undisturbed alpine heathland vegetation."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Impacts from off-track trampling, camping, vehicles, or litter.",
        recommendation: "Keep foot traffic on hardened boardwalks/tracks and educate visitors.",
        criteria: [
          "Very Poor: Severe trampling, braiding tracks, or vehicle scarring.",
          "Poor: Significant human disturbance damaging fragile soils.",
          "Fair: Moderate localized track widening or trampling.",
          "Good: Low impact confined to formed tracks.",
          "Very Good: Very minimal human disturbance.",
          "Excellent: Undisturbed alpine heathland."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Extent and quality of cushion moorland, fjaeldmark, and shrubland mosaics.",
        recommendation: "Protect intact alpine mosaics and minimize edge disturbance.",
        criteria: [
          "Very Poor: Very limited intact habitat.",
          "Poor: Limited habitat with suboptimal quality.",
          "Fair: Moderate habitat availability.",
          "Good: Good extent and quality of alpine microhabitats.",
          "Very Good: Very good intact habitat mosaic.",
          "Excellent: Optimal, intact alpine habitat mosaic."
        ]
      },
      {
        name: "Climate Change Impact",
        category: "Threats",
        description: "Observed drying of bogs, heat stress, or shrub encroachment.",
        recommendation: "Establish long-term alpine monitoring plots and reduce compounding stressors.",
        criteria: [
          "Very Poor: Severe drying, dieback, and loss of snowpatch communities.",
          "Poor: High climate stress causing noticeable shifts.",
          "Fair: Moderate warming/drying indicators.",
          "Good: Low observed climate degradation.",
          "Very Good: Very low impact with high resilience.",
          "Excellent: Stable, resilient alpine community."
        ]
      },
      {
        name: "Erosion and Sedimentation",
        category: "Physical",
        description: "Wind/water/frost-heave erosion of fragile alpine peat soils.",
        recommendation: "Stabilize eroding peat margins and divert concentrated track runoff.",
        criteria: [
          "Very Poor: Severe peat stripping and gully erosion.",
          "Poor: High erosion exposing subsoil and gravel.",
          "Fair: Moderate localized peat erosion.",
          "Good: Low erosion with mostly intact soil cover.",
          "Very Good: Very low erosion.",
          "Excellent: Intact, stabilized alpine peat and soil mantle."
        ]
      },
      {
        name: "Heathland Infrastructure",
        category: "Management",
        description: "Management of boardwalks, huts, markers, and drainage.",
        recommendation: "Maintain raised boardwalks over boggy peat and audit drainage.",
        criteria: [
          "Very Poor: Poorly sited/eroding tracks causing severe peat damage.",
          "Poor: Suboptimal track hardening causing widening.",
          "Fair: Moderately managed infrastructure with minor braiding.",
          "Good: Well-maintained boardwalks/tracks protecting vegetation.",
          "Very Good: Very well-managed minimal-footprint infrastructure.",
          "Excellent: Exemplary track hardening and zero off-track damage."
        ]
      },
      {
        name: "Conservation Efforts",
        category: "Management",
        description: "Effectiveness of biosecurity hygiene stations, zoning, and monitoring.",
        recommendation: "Maintain washdown stations, signage, and long-term vegetation monitoring.",
        criteria: [
          "Very Poor: No effective conservation measures evident.",
          "Poor: Suboptimal conservation measures.",
          "Fair: Moderately effective protection.",
          "Good: Effective management and visitor education.",
          "Very Good: Very effective ongoing protection.",
          "Excellent: Comprehensive alpine conservation program."
        ]
      }
    ]
  },

  "alpine-advanced": {
    id: "alpine-advanced",
    domainId: "alpine",
    title: "Alpine Heathland Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "alpine-basic",
    accent: "#004d40",
    reference: "From Forest to Fjaeldmark — Quantitative Metrics",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 5, "Fauna Presence": 4, "Invasive Species": 5, "Vegetation Health": 5, "Human Impact": 5 },
      degraded: { "Plant Diversity": 1, "Water Quality": 1, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 1, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Native alpine vascular/cryptogam species count per survey site.",
        recommendation: "Track alpine quadrat species richness across elevation gradients.",
        criteria: [
          "Very Poor: < 8 native alpine plant species.",
          "Poor: 8–14 native species.",
          "Fair: 15–22 native species.",
          "Good: 23–30 native species.",
          "Very Good: 31–40 native species.",
          "Excellent: > 40 native alpine plant species."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Measured in alpine tarns/streams (DO mg/L, pH, turbidity NTU).",
        recommendation: "Prevent peat sediment runoff from tracks into alpine tarns.",
        criteria: [
          "Very Poor: DO < 4 mg/L or turbidity > 50 NTU.",
          "Poor: DO 4–6 mg/L or turbidity 25–50 NTU.",
          "Fair: DO 6–7 mg/L or turbidity 10–25 NTU.",
          "Good: DO 7–8.5 mg/L, pH 5.5–7.5, turbidity 5–10 NTU.",
          "Very Good: DO 8.5–10 mg/L, turbidity 2–5 NTU.",
          "Excellent: DO > 10 mg/L, turbidity < 2 NTU (pristine tarn)."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Percentage of expected alpine indicator fauna species recorded.",
        recommendation: "Monitor sensitive alpine skinks, invertebrates, and ground birds.",
        criteria: [
          "Very Poor: < 20% of expected indicator fauna recorded.",
          "Poor: 20–40% recorded.",
          "Fair: 40–60% recorded.",
          "Good: 60–80% recorded.",
          "Very Good: 80–90% recorded.",
          "Excellent: > 90% of expected alpine fauna recorded."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Percentage cover of weeds or area affected by pests/pathogens.",
        recommendation: "Eradicate alpine weeds early and maintain strict Phytophthora hygiene.",
        criteria: [
          "Very Poor: > 25% area affected by weeds/pests/pathogens.",
          "Poor: 15–25% affected.",
          "Fair: 5–15% affected.",
          "Good: 1–5% affected.",
          "Very Good: < 1% localized occurrence.",
          "Excellent: 0% invasive weeds or pathogen symptoms."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Percentage healthy intact alpine shrub/cushion/herb cover.",
        recommendation: "Exclude fire and foot traffic to allow ultra-slow alpine recovery.",
        criteria: [
          "Very Poor: < 25% healthy alpine cover (heavy dieback/bare peat).",
          "Poor: 25–45% cover.",
          "Fair: 45–65% cover.",
          "Good: 65–80% cover.",
          "Very Good: 80–90% cover.",
          "Excellent: > 90% intact healthy alpine vegetation."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Percentage of surveyed heathland degraded by trampling or tracks.",
        recommendation: "Confine all foot traffic to elevated boardwalks where > 5% impacted.",
        criteria: [
          "Very Poor: > 30% of area scarred by trampling/tracks.",
          "Poor: 20–30% degraded.",
          "Fair: 10–20% degraded.",
          "Good: 5–10% degraded.",
          "Very Good: 1–5% degraded.",
          "Excellent: < 1% human-induced disturbance."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Percentage of site retaining intact alpine vegetation mosaics.",
        recommendation: "Protect refugial snowpatch and cushion habitats.",
        criteria: [
          "Very Poor: < 20% intact alpine habitat.",
          "Poor: 20–40% intact habitat.",
          "Fair: 40–60% intact habitat.",
          "Good: 60–80% intact habitat.",
          "Very Good: 80–90% intact habitat.",
          "Excellent: > 90% intact alpine habitat."
        ]
      },
      {
        name: "Climate Change Impact",
        category: "Threats",
        description: "Estimated % loss/shift in moisture-dependent or snowpatch flora.",
        recommendation: "Maintain permanent photo-points and hydrological monitoring.",
        criteria: [
          "Very Poor: > 40% loss/dieback of moisture-sensitive alpine flora.",
          "Poor: 25–40% loss/shift.",
          "Fair: 15–25% loss/shift.",
          "Good: 5–15% loss/shift.",
          "Very Good: 1–5% shift.",
          "Excellent: < 1% measurable degradation."
        ]
      },
      {
        name: "Erosion and Sedimentation",
        category: "Physical",
        description: "Percentage of ground surface showing bare eroding peat or gravel deflation.",
        recommendation: "Install jute/coir stabilization on active peat scars immediately.",
        criteria: [
          "Very Poor: > 35% bare/eroding peat surface.",
          "Poor: 20–35% eroding surface.",
          "Fair: 10–20% eroding surface.",
          "Good: 5–10% eroding surface.",
          "Very Good: 1–5% bare ground.",
          "Excellent: < 1% bare eroding soil."
        ]
      },
      {
        name: "Heathland Infrastructure",
        category: "Management",
        description: "Percentage of corridor width/area damaged by poorly drained tracks.",
        recommendation: "Upgrade muddy/braided sections to raised mesh or timber boardwalks.",
        criteria: [
          "Very Poor: > 25% of track corridor braided/degraded.",
          "Poor: 15–25% degraded.",
          "Fair: 8–15% degraded.",
          "Good: 3–8% degraded.",
          "Very Good: 1–3% minor edge wear.",
          "Excellent: < 1% infrastructure footprint outside hardened path."
        ]
      },
      {
        name: "Conservation Efforts",
        category: "Management",
        description: "Measured compliance and protection coverage across management zones.",
        recommendation: "Audit washdown usage, track compliance, and fire-management plans.",
        criteria: [
          "Very Poor: No active management; > 40% ongoing degradation.",
          "Poor: Weak management; 25–40% ongoing degradation.",
          "Fair: Moderate protection; 10–25% degradation.",
          "Good: Effective protection; 5–10% degradation.",
          "Very Good: Very effective protection; 1–5% degradation.",
          "Excellent: Comprehensive protection; < 1% degradation."
        ]
      }
    ]
  },

  // =========================================================
  // 9. LOWLAND GRASSLAND ASSESSMENT (Basic + Advanced)
  // =========================================================
  "grassland-basic": {
    id: "grassland-basic",
    domainId: "grassland",
    title: "Lowland Grassland Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "grassland-advanced",
    accent: "#388e3c",
    reference: "Lowland Native Grasslands of Tasmania",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 4, "Fauna Presence": 4, "Invasive Species": 4, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 1, "Water Quality": 2, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 2, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Variety of native tussock grasses and inter-tussock wildflowers/forbs.",
        recommendation: "Manage biomass via ecological burning or pulse grazing to keep inter-tussock spaces open.",
        criteria: [
          "Very Poor: Very few native plant species present; simplified sward.",
          "Poor: Low native diversity, dominated by 1–2 species.",
          "Fair: Moderate diversity with some inter-tussock forbs missing.",
          "Good: High native grass and forb diversity.",
          "Very Good: Very high native diversity including sensitive wildflowers.",
          "Excellent: Exceptional native grassland richness thriving."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Quality of drainage lines, soakages, and runoff within the grassland.",
        recommendation: "Avoid fertilizer drift and protect seasonal wetland depressions.",
        criteria: [
          "Very Poor: Polluted runoff or heavy nutrient enrichment.",
          "Poor: Noticeable runoff and sedimentation.",
          "Fair: Moderate water quality with minor agricultural runoff.",
          "Good: Good water quality in depressions/creeks.",
          "Very Good: Very good water quality with intact buffers.",
          "Excellent: Clean hydrology with no fertilizer/pollutant contamination."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Presence of grassland birds, reptiles, bandicoots, and native pollinators.",
        recommendation: "Retain tussock structural heterogeneity, rocks, and scattered trees.",
        criteria: [
          "Very Poor: Very few native grassland fauna present.",
          "Poor: Low presence of key fauna.",
          "Fair: Moderate fauna presence.",
          "Good: Good presence of grassland birds, reptiles, and insects.",
          "Very Good: Very good fauna diversity.",
          "Excellent: Thriving native grassland fauna community."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Spread of exotic pasture grasses and broadleaf weeds.",
        recommendation: "Spot-spray priority weeds and avoid soil disturbance or fertilizer addition.",
        criteria: [
          "Very Poor: Exotic grasses/weeds dominate and suppress native flora.",
          "Poor: Significant weed invasion causing noticeable harm.",
          "Fair: Moderate weed presence in patches.",
          "Good: Low weed presence with minimal impact.",
          "Very Good: Very low weed presence.",
          "Excellent: Negligible or zero invasive species."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Tussock vigour, flowering, and balance between thatch and open gaps.",
        recommendation: "Implement appropriate ecological fire/grazing intervals to prevent rank thatch.",
        criteria: [
          "Very Poor: Very poor health; dead/overgrazed or smothered tussocks.",
          "Poor: Poor tussock vigour and cover.",
          "Fair: Moderate tussock health.",
          "Good: Good tussock structure and healthy recruitment.",
          "Very Good: Very good vigour and open inter-tussock structure.",
          "Excellent: Optimal tussock health and active seed set."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Effects of cultivation, fertilizer addition, heavy grazing, or vehicles.",
        recommendation: "Exclude ploughing, superphosphate, and set-stocked heavy grazing.",
        criteria: [
          "Very Poor: Severe cultivation, heavy set-stocking, or fertilizer impacts.",
          "Poor: Significant degradation from land-use pressure.",
          "Fair: Moderate grazing or edge disturbance.",
          "Good: Low disturbance with conservation-friendly management.",
          "Very Good: Minimal disturbance.",
          "Excellent: Well-protected native grassland remnant."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Extent of intact tussock, surface rock, and woody debris microhabitats.",
        recommendation: "Retain surface rocks and scattered native trees/shrubs.",
        criteria: [
          "Very Poor: Very limited microhabitats and poor quality.",
          "Poor: Limited habitat structure.",
          "Fair: Moderate habitat availability.",
          "Good: Good grassland habitat features.",
          "Very Good: Very good structural diversity.",
          "Excellent: Optimal, intact grassland habitat mosaic."
        ]
      },
      {
        name: "Climate Change Impact",
        category: "Threats",
        description: "Drought dieback, extreme heat stress, or altered fire regimes.",
        recommendation: "Reduce compounding grazing/weed stressors during drought years.",
        criteria: [
          "Very Poor: Severe drought mortality or degradation.",
          "Poor: High stress causing noticeable loss.",
          "Fair: Moderate seasonal stress.",
          "Good: Low climate stress.",
          "Very Good: Very resilient grassland sward.",
          "Excellent: Highly resilient with negligible climate damage."
        ]
      },
      {
        name: "Erosion and Sedimentation",
        category: "Physical",
        description: "Bare soil exposure, scalding, and sheet erosion between tussocks.",
        recommendation: "Destock during dry periods to keep protective groundcover intact.",
        criteria: [
          "Very Poor: Severe bare ground and active sheet/gully erosion.",
          "Poor: High erosion risk with large bare scalds.",
          "Fair: Moderate localized soil exposure.",
          "Good: Low erosion with stable groundcover.",
          "Very Good: Very low erosion.",
          "Excellent: Stable soil surface protected by tussocks and cryptogams."
        ]
      },
      {
        name: "Grassland Infrastructure",
        category: "Management",
        description: "Impact of farm tracks, fencelines, and firebreaks on remnant patches.",
        recommendation: "Route tracks along existing edges and clean machinery before entry.",
        criteria: [
          "Very Poor: Tracks/firebreaks fragmenting core remnant.",
          "Poor: Suboptimal track placement introducing weeds.",
          "Fair: Moderate localized edge impact.",
          "Good: Well-sited perimeter tracks/fences.",
          "Very Good: Minimal infrastructure impact.",
          "Excellent: Thoughtfully managed boundary infrastructure."
        ]
      },
      {
        name: "Conservation Efforts",
        category: "Management",
        description: "Effectiveness of covenants, weed control, and ecological grazing/fire plans.",
        recommendation: "Maintain adaptive grazing/burning calendar and regular floristic checks.",
        criteria: [
          "Very Poor: No active conservation management.",
          "Poor: Suboptimal management leading to decline.",
          "Fair: Moderately effective management.",
          "Good: Effective conservation management.",
          "Very Good: Very effective ongoing stewardship.",
          "Excellent: Exemplary native grassland conservation program."
        ]
      }
    ]
  },

  "grassland-advanced": {
    id: "grassland-advanced",
    domainId: "grassland",
    title: "Lowland Grassland Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "grassland-basic",
    accent: "#1b5e20",
    reference: "Lowland Native Grasslands of Tasmania — Quantitative",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 4, "Fauna Presence": 4, "Invasive Species": 5, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 1, "Water Quality": 2, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 1, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Native grass and inter-tussock forb species richness per 20x20 m plot.",
        recommendation: "Use mosaic ecological burns to boost inter-tussock forb recruitment.",
        criteria: [
          "Very Poor: < 5 native grassland species per plot.",
          "Poor: 5–10 native species.",
          "Fair: 11–18 native species.",
          "Good: 19–25 native species.",
          "Very Good: 26–35 native species.",
          "Excellent: > 35 native grassland species per plot."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Measured in grassland drainage lines (turbidity NTU, nutrient runoff).",
        recommendation: "Maintain unfertilized buffer strips along drainage depressions.",
        criteria: [
          "Very Poor: Turbidity > 100 NTU, high nutrient/fertilizer runoff.",
          "Poor: Turbidity 50–100 NTU, elevated nutrients.",
          "Fair: Turbidity 25–50 NTU, moderate runoff.",
          "Good: Turbidity 10–25 NTU, low nutrients.",
          "Very Good: Turbidity 5–10 NTU, minimal runoff.",
          "Excellent: Turbidity < 5 NTU, clean unenriched drainage."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Percentage of expected native grassland fauna guilds recorded.",
        recommendation: "Maintain heterogeneous tussock heights and rock refuges.",
        criteria: [
          "Very Poor: < 20% of expected grassland fauna guilds.",
          "Poor: 20–40% recorded.",
          "Fair: 40–60% recorded.",
          "Good: 60–80% recorded.",
          "Very Good: 80–90% recorded.",
          "Excellent: > 90% of expected fauna guilds thriving."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Percentage cover of exotic pasture grasses and weeds.",
        recommendation: "Control exotic grasses/weeds exceeding 10% projective cover.",
        criteria: [
          "Very Poor: > 50% exotic weed/pasture grass cover.",
          "Poor: 30–50% exotic cover.",
          "Fair: 15–30% exotic cover.",
          "Good: 5–15% exotic cover.",
          "Very Good: 1–5% exotic cover.",
          "Excellent: < 1% exotic weed cover."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Percentage native perennial tussock/forb cover (target ~50–85% + open cryptogam gaps).",
        recommendation: "Balance biomass via pulse grazing or cool burns so native cover thrives.",
        criteria: [
          "Very Poor: < 20% native perennial cover.",
          "Poor: 20–35% native cover.",
          "Fair: 35–50% native cover.",
          "Good: 50–70% native cover.",
          "Very Good: 70–85% native cover with healthy inter-tussock spaces.",
          "Excellent: > 85% native cover with active forb recruitment."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Percentage of remnant altered by ploughing, fertilizer, or overgrazing.",
        recommendation: "Protect unploughed remnants from fertilizer drift and heavy stocking.",
        criteria: [
          "Very Poor: > 50% of remnant degraded by cultivation/overgrazing.",
          "Poor: 30–50% degraded.",
          "Fair: 15–30% degraded.",
          "Good: 5–15% degraded.",
          "Very Good: 1–5% degraded.",
          "Excellent: < 1% anthropogenic degradation."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Percentage of site retaining intact tussock + rock/cryptogam structure.",
        recommendation: "Leave surface rock undisturbed and protect remnant edges.",
        criteria: [
          "Very Poor: < 20% suitable intact habitat.",
          "Poor: 20–40% intact.",
          "Fair: 40–60% intact.",
          "Good: 60–80% intact.",
          "Very Good: 80–90% intact.",
          "Excellent: > 90% intact grassland habitat."
        ]
      },
      {
        name: "Climate Change Impact",
        category: "Threats",
        description: "Estimated % tussock mortality or degradation from drought/heat extremes.",
        recommendation: "Remove grazing pressure early during dry seasons.",
        criteria: [
          "Very Poor: > 40% climate/drought tussock mortality.",
          "Poor: 25–40% loss/stress.",
          "Fair: 15–25% stress.",
          "Good: 5–15% stress.",
          "Very Good: 1–5% stress.",
          "Excellent: < 1% climate-driven loss."
        ]
      },
      {
        name: "Erosion and Sedimentation",
        category: "Physical",
        description: "Percentage bare eroding soil (excluding natural cryptogam crust).",
        recommendation: "Maintain total groundcover (native litter + tussock + crust) > 85%.",
        criteria: [
          "Very Poor: > 40% bare eroding soil.",
          "Poor: 25–40% bare eroding soil.",
          "Fair: 15–25% bare eroding soil.",
          "Good: 5–15% bare eroding soil.",
          "Very Good: 1–5% bare soil.",
          "Excellent: < 1% active soil erosion."
        ]
      },
      {
        name: "Grassland Infrastructure",
        category: "Management",
        description: "Percentage of remnant impacted by tracks, pipelines, or firebreaks.",
        recommendation: "Restrict vehicles to boundary tracks and enforce weed washdown.",
        criteria: [
          "Very Poor: > 25% of patch disturbed by tracks/infrastructure.",
          "Poor: 15–25% disturbed.",
          "Fair: 8–15% disturbed.",
          "Good: 3–8% disturbed.",
          "Very Good: 1–3% disturbed.",
          "Excellent: < 1% internal infrastructure disturbance."
        ]
      },
      {
        name: "Conservation Efforts",
        category: "Management",
        description: "Effectiveness of active conservation management across the site.",
        recommendation: "Track annual weed cover and native forb counts against management goals.",
        criteria: [
          "Very Poor: Ineffective management; > 40% ongoing decline.",
          "Poor: Suboptimal management; 25–40% decline.",
          "Fair: Moderate outcomes; 10–25% decline.",
          "Good: Effective management; 5–10% stress.",
          "Very Good: Very effective management; 1–5% stress.",
          "Excellent: Comprehensive conservation outcomes (< 1% decline)."
        ]
      }
    ]
  }
});
