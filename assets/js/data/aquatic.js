window.registerEcoTools({
  // =========================================================
  // 1. COASTAL ECOSYSTEM HEALTH (Basic + Advanced)
  // =========================================================
  "coastal-basic": {
    id: "coastal-basic",
    domainId: "coastal",
    title: "Coastal Ecosystem Health",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "coastal-advanced",
    accent: "#1e88e5",
    reference: "Tasmanian Coastal Works Handbook",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 4, "Fauna Presence": 4, "Invasive Species": 5, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 1, "Water Quality": 2, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 2, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Measures the variety of native plant species within the coastal ecosystem.",
        recommendation: "Increase coastal habitat variety and protect native dune and foreshore plant species.",
        criteria: [
          "Very Poor: Very few plant species present, indicating a highly degraded ecosystem.",
          "Poor: Low plant diversity, with only a few species dominating.",
          "Fair: Moderate plant diversity, but some species are underrepresented.",
          "Good: High plant diversity, with a balanced representation of species.",
          "Very Good: Very high plant diversity, indicating a healthy and resilient ecosystem.",
          "Excellent: Exceptional plant diversity, with a wide variety of species thriving."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Assesses the quality and clarity of water in the coastal ecosystem.",
        recommendation: "Reduce pollution sources and improve coastal stormwater management.",
        criteria: [
          "Very Poor: Very poor water quality, with high levels of visible pollutants or scum.",
          "Poor: Poor water quality, with noticeable pollution or turbidity.",
          "Fair: Moderate water quality, with some localized pollution.",
          "Good: Good water quality, with low levels of pollutants.",
          "Very Good: Very good water quality, with minimal pollution.",
          "Excellent: Excellent water quality, clear with no detectable pollutants."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Evaluates the presence and health of key animal species in the coastal zone.",
        recommendation: "Protect shorebird and coastal fauna habitats and reduce disturbance.",
        criteria: [
          "Very Poor: Very few key animal species present, indicating a highly degraded ecosystem.",
          "Poor: Low presence of key animal species, with some species struggling.",
          "Fair: Moderate presence of key animal species, but some guilds are underrepresented.",
          "Good: Good presence of key animal species, with a balanced representation.",
          "Very Good: Very good presence of key animal species, indicating a healthy ecosystem.",
          "Excellent: Exceptional presence of key animal species, with a wide variety thriving."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Monitors the impact and spread of coastal weeds and invasive pests.",
        recommendation: "Control invasive species through targeted weeding and early-detection monitoring.",
        criteria: [
          "Very Poor: High impact and spread of invasive species, severely affecting the ecosystem.",
          "Poor: Significant presence of invasive species, causing noticeable harm.",
          "Fair: Moderate presence of invasive species, with some impact on native communities.",
          "Good: Low presence of invasive species, with minimal impact.",
          "Very Good: Very low presence of invasive species, with negligible impact.",
          "Excellent: No presence of invasive species, indicating a well-protected ecosystem."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Assesses the extent, cover, and vitality of coastal vegetation.",
        recommendation: "Replant native coastal species and prevent clearing or trampling.",
        criteria: [
          "Very Poor: Very poor vegetation health, with low coverage and vitality.",
          "Poor: Poor vegetation health, with suboptimal coverage and vitality.",
          "Fair: Moderate vegetation health, with acceptable coverage and vitality.",
          "Good: Good vegetation health, with good coverage and vitality.",
          "Very Good: Very good vegetation health, with high coverage and vitality.",
          "Excellent: Exceptional vegetation health, with optimal coverage and vitality."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Evaluates disturbance from tracks, vehicles, litter, and coastal activities.",
        recommendation: "Promote sustainable foreshore access using defined tracks and buffer zones.",
        criteria: [
          "Very Poor: High negative impact from human activities, severely affecting the coast.",
          "Poor: Significant negative impact from human activities, causing noticeable harm.",
          "Fair: Moderate negative impact from human activities, with some localized harm.",
          "Good: Low negative impact from human activities, with minimal harm.",
          "Very Good: Very low negative impact from human activities, with negligible harm.",
          "Excellent: No negative impact from human activities, indicating strong protection."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Measures the extent and quality of distinct coastal habitat zones.",
        recommendation: "Protect intact dune/estuarine zones and restore degraded patches.",
        criteria: [
          "Very Poor: Very limited habitat availability, with poor quality.",
          "Poor: Limited habitat availability, with suboptimal quality.",
          "Fair: Moderate habitat availability, with acceptable quality.",
          "Good: Good habitat availability, with good quality.",
          "Very Good: Very good habitat availability, with high quality.",
          "Excellent: Exceptional habitat availability, with optimal quality."
        ]
      },
      {
        name: "Climate Change Impact",
        category: "Threats",
        description: "Observes storm surge erosion, inundation, and heat stress indicators.",
        recommendation: "Implement climate-resilient coastal buffers and track shoreline shifts.",
        criteria: [
          "Very Poor: Severe climate/storm impacts causing major habitat damage.",
          "Poor: High impact causing noticeable coastal retreat or stress.",
          "Fair: Moderate impact with some observable shoreline changes.",
          "Good: Low impact with minimal structural harm.",
          "Very Good: Very low impact with strong natural buffering.",
          "Excellent: Resilient coast with no observable climate-driven degradation."
        ]
      },
      {
        name: "Erosion and Sedimentation",
        category: "Physical",
        description: "Evaluates dune blowouts, bank slumping, and sediment stability.",
        recommendation: "Stabilize dunes with native plantings, brush matting, and access fencing.",
        criteria: [
          "Very Poor: Severe erosion and sedimentation issues damaging coastal landforms.",
          "Poor: High erosion and sedimentation causing noticeable harm.",
          "Fair: Moderate erosion issues with localized instability.",
          "Good: Low erosion with mostly stable coastal profiles.",
          "Very Good: Very low erosion and healthy natural sediment movement.",
          "Excellent: Stable shoreline with effective erosion management."
        ]
      },
      {
        name: "Coastal Infrastructure",
        category: "Management",
        description: "Assesses how paths, seawalls, and drainage interact with coastal habitats.",
        recommendation: "Maintain sustainable accessways and minimize hard-engineering impacts.",
        criteria: [
          "Very Poor: Poorly managed infrastructure causing major habitat damage.",
          "Poor: Suboptimal infrastructure design causing noticeable erosion or runoff.",
          "Fair: Moderately managed infrastructure with some localized impact.",
          "Good: Well-managed infrastructure with minimal impact.",
          "Very Good: Very well-managed infrastructure with negligible impact.",
          "Excellent: Thoughtfully sited and maintained coastal infrastructure."
        ]
      },
      {
        name: "Conservation Efforts",
        category: "Management",
        description: "Evaluates active coastal restoration, monitoring, and community stewardship.",
        recommendation: "Expand Coastcare/community monitoring and regular site maintenance.",
        criteria: [
          "Very Poor: No effective conservation or protection efforts evident.",
          "Poor: Minimal or inconsistent conservation actions.",
          "Fair: Moderately effective conservation efforts with mixed outcomes.",
          "Good: Effective conservation efforts protecting key values.",
          "Very Good: Very effective ongoing restoration and monitoring.",
          "Excellent: Exemplary conservation management with strong outcomes."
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
    reference: "Tasmanian Coastal Works Handbook",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 4, "Fauna Presence": 4, "Invasive Species": 5, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 1, "Water Quality": 1, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 1, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Count of native plant species recorded in the coastal zone.",
        recommendation: "Conduct structured transect surveys and restore underrepresented coastal strata.",
        criteria: [
          "Very Poor: < 5 plant species present.",
          "Poor: 5–10 plant species present.",
          "Fair: 11–20 plant species present.",
          "Good: 21–30 plant species present.",
          "Very Good: 31–40 plant species present.",
          "Excellent: > 40 plant species present."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Measured via Dissolved Oxygen (mg/L), pH, and Turbidity (NTU).",
        recommendation: "Reduce nutrient/sediment loads and monitor stormwater outfalls.",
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
        description: "Count of key native fauna species observed or recorded.",
        recommendation: "Protect critical roosting/breeding areas and establish seasonal fauna counts.",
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
        description: "Percentage of surveyed coastal area covered by invasive species.",
        recommendation: "Prioritize containment lines and follow-up weed control across affected zones.",
        criteria: [
          "Very Poor: Invasive species cover > 50% of the area.",
          "Poor: Invasive species cover 30–50% of the area.",
          "Fair: Invasive species cover 20–30% of the area.",
          "Good: Invasive species cover 10–20% of the area.",
          "Very Good: Invasive species cover 5–10% of the area.",
          "Excellent: Invasive species cover < 5% of the area."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Percentage vegetation cover and structural vitality index.",
        recommendation: "Revegetate bare foreshore patches with local-provenance coastal species.",
        criteria: [
          "Very Poor: Vegetation cover < 20%, vitality index < 2.",
          "Poor: Vegetation cover 20–40%, vitality index 2–3.",
          "Fair: Vegetation cover 40–60%, vitality index 3–4.",
          "Good: Vegetation cover 60–80%, vitality index 4–5.",
          "Very Good: Vegetation cover 80–90%, vitality index 5–6.",
          "Excellent: Vegetation cover > 90%, vitality index > 6."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Percentage of coastal habitat showing degradation from human activity.",
        recommendation: "Formalize boardwalks/fencing and establish clear setback buffers.",
        criteria: [
          "Very Poor: Human activities cause > 50% habitat degradation.",
          "Poor: Human activities cause 30–50% habitat degradation.",
          "Fair: Human activities cause 20–30% habitat degradation.",
          "Good: Human activities cause 10–20% habitat degradation.",
          "Very Good: Human activities cause 5–10% habitat degradation.",
          "Excellent: Human activities cause < 5% habitat degradation."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Percentage of coastal zone providing suitable intact habitat.",
        recommendation: "Protect intact habitat corridors and restore degraded foreshore zones.",
        criteria: [
          "Very Poor: < 20% of the area is suitable habitat.",
          "Poor: 20–40% of the area is suitable habitat.",
          "Fair: 40–60% of the area is suitable habitat.",
          "Good: 60–80% of the area is suitable habitat.",
          "Very Good: 80–90% of the area is suitable habitat.",
          "Excellent: > 90% of the area is suitable habitat."
        ]
      },
      {
        name: "Climate Change Impact",
        category: "Threats",
        description: "Estimated % habitat loss/degradation attributable to storm surge or sea-level rise.",
        recommendation: "Monitor shoreline profiles and maintain wide vegetated retreat buffers.",
        criteria: [
          "Very Poor: Severe impact with > 50% habitat loss or degradation.",
          "Poor: High impact with 30–50% habitat loss or degradation.",
          "Fair: Moderate impact with 20–30% habitat loss or degradation.",
          "Good: Low impact with 10–20% habitat loss or degradation.",
          "Very Good: Very low impact with 5–10% habitat loss or degradation.",
          "Excellent: Minimal impact with < 5% habitat loss or degradation."
        ]
      },
      {
        name: "Erosion and Sedimentation",
        category: "Physical",
        description: "Percentage of foreshore affected by active erosion or excessive sedimentation.",
        recommendation: "Apply soft-engineering stabilization per Tasmanian Coastal Works Handbook.",
        criteria: [
          "Very Poor: Severe erosion/sedimentation affecting > 50% of the area.",
          "Poor: High erosion/sedimentation affecting 30–50% of the area.",
          "Fair: Moderate erosion/sedimentation affecting 20–30% of the area.",
          "Good: Low erosion/sedimentation affecting 10–20% of the area.",
          "Very Good: Very low erosion/sedimentation affecting 5–10% of the area.",
          "Excellent: Minimal erosion/sedimentation affecting < 5% of the area."
        ]
      },
      {
        name: "Coastal Infrastructure",
        category: "Management",
        description: "Extent of habitat degradation linked to coastal structures and access.",
        recommendation: "Audit stormwater outfalls, tracks, and seawalls for ecological impact.",
        criteria: [
          "Very Poor: Poorly managed infrastructure causing > 50% habitat degradation.",
          "Poor: Suboptimal management causing 30–50% habitat degradation.",
          "Fair: Moderately managed infrastructure causing 20–30% habitat degradation.",
          "Good: Well-managed infrastructure causing 10–20% habitat degradation.",
          "Very Good: Very well-managed infrastructure causing 5–10% habitat degradation.",
          "Excellent: Exceptionally managed infrastructure causing < 5% degradation."
        ]
      },
      {
        name: "Conservation Efforts",
        category: "Management",
        description: "Effectiveness of coastal protection and restoration programs.",
        recommendation: "Strengthen monitoring cadence and community Coastcare partnerships.",
        criteria: [
          "Very Poor: Ineffective efforts; > 50% ongoing habitat loss/degradation.",
          "Poor: Suboptimal efforts; 30–50% habitat loss/degradation.",
          "Fair: Moderately effective efforts; 20–30% habitat loss/degradation.",
          "Good: Effective efforts; 10–20% habitat loss/degradation.",
          "Very Good: Very effective efforts; 5–10% habitat loss/degradation.",
          "Excellent: Exceptionally effective efforts; < 5% habitat loss/degradation."
        ]
      }
    ]
  },

  // =========================================================
  // 2. FRESHWATER QUALITY MONITORING (Basic + Advanced)
  // =========================================================
  "freshwater-basic": {
    id: "freshwater-basic",
    domainId: "freshwater",
    title: "Freshwater Quality Monitoring",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "freshwater-advanced",
    accent: "#0288d1",
    reference: "Introductory Stream & Freshwater Indicators",
    defaultCount: 7,
    presets: {
      healthy: { "Temperature": 5, "pH Level": 4, "Dissolved Oxygen": 5, "Conductivity": 4, "Total Dissolved Solids": 5, "Turbidity": 5, "Oxidation Reduction Potential": 4 },
      degraded: { "Temperature": 2, "pH Level": 2, "Dissolved Oxygen": 1, "Conductivity": 2, "Total Dissolved Solids": 2, "Turbidity": 1, "Oxidation Reduction Potential": 2 }
    },
    components: [
      {
        name: "Temperature",
        category: "Physical",
        description: "Qualitative thermal regime based on shading, flow, and thermal discharges.",
        recommendation: "Maintain riparian shading and limit warm stormwater or industrial discharges.",
        criteria: [
          "Very Poor: Unnaturally warm or stagnant exposed water stressful to aquatic life.",
          "Poor: Little riparian shade; noticeable afternoon heating.",
          "Fair: Partial shade with moderate seasonal temperature swings.",
          "Good: Generally cool water with adequate riparian cover.",
          "Very Good: Consistently cool, shaded stream conditions.",
          "Excellent: Natural, cool thermal regime supporting sensitive native fish/invertebrates."
        ]
      },
      {
        name: "pH Level",
        category: "Chemistry",
        description: "Qualitative acidity/alkalinity cues (acidic runoff, limestone buffering, biota).",
        recommendation: "Investigate acid sulfate soils, mine/industrial runoff, or catchment land use.",
        criteria: [
          "Very Poor: Extreme acidity/alkalinity signs (acid staining, dead biota).",
          "Poor: Noticeable pH stress indicators from catchment runoff.",
          "Fair: Mildly skewed pH conditions reducing sensitive species.",
          "Good: Balanced pH supporting diverse stream macroinvertebrates.",
          "Very Good: Stable, well-buffered pH regime.",
          "Excellent: Optimal natural pH for thriving freshwater ecosystems."
        ]
      },
      {
        name: "Dissolved Oxygen",
        category: "Chemistry",
        description: "Visual aeration cues (riffles, flow, lack of stagnation or algal decay).",
        recommendation: "Restore riffle habitat, maintain environmental flows, and cut organic loads.",
        criteria: [
          "Very Poor: Stagnant, foul-smelling water with signs of oxygen depletion.",
          "Poor: Sluggish flow with heavy algal or organic buildup.",
          "Fair: Moderate flow and aeration with occasional low-oxygen pools.",
          "Good: Steady flow and riffles maintaining healthy aeration.",
          "Very Good: Well-aerated stream with clean riffles and pools.",
          "Excellent: Vigorous, well-oxygenated water supporting sensitive aquatic fauna."
        ]
      },
      {
        name: "Conductivity",
        category: "Salinity",
        description: "Qualitative cues of dissolved salts and mineral runoff.",
        recommendation: "Manage saline groundwater intrusion, agricultural runoff, and urban salts.",
        criteria: [
          "Very Poor: Heavy salt/mineral inputs (salt crusts, dieback along banks).",
          "Poor: High runoff influence elevating dissolved ions.",
          "Fair: Moderate mineral loading from catchment drainage.",
          "Good: Low-to-moderate natural conductivity.",
          "Very Good: Low dissolved salt load consistent with healthy catchments.",
          "Excellent: Clean, low-salinity freshwater regime."
        ]
      },
      {
        name: "Total Dissolved Solids",
        category: "Chemistry",
        description: "Combined dissolved inorganic/organic load inferred from catchment inputs.",
        recommendation: "Improve catchment filtration via wetlands and vegetated buffers.",
        criteria: [
          "Very Poor: Heavy urban/agricultural/industrial dissolved load.",
          "Poor: Noticeable dissolved runoff and catchment pollution.",
          "Fair: Moderate dissolved substance input.",
          "Good: Low dissolved contaminant indicators.",
          "Very Good: Very clean catchment inflows.",
          "Excellent: Pristine dissolved solids profile."
        ]
      },
      {
        name: "Turbidity",
        category: "Physical",
        description: "Visual water clarity and suspended sediment load.",
        recommendation: "Implement sediment traps, stock exclusion, and riverbank stabilization.",
        criteria: [
          "Very Poor: Extremely muddy/opaque water with heavy suspended sediment.",
          "Poor: Quite cloudy water even during baseflow.",
          "Fair: Somewhat cloudy water with visible suspended fines.",
          "Good: Mostly clear water; stream bed visible in shallows.",
          "Very Good: Very clear water with minimal sediment.",
          "Excellent: Crystal-clear water indicating minimal erosion."
        ]
      },
      {
        name: "Oxidation Reduction Potential",
        category: "Chemistry",
        description: "Qualitative redox indicators (absence of black anoxic mud or sulfur odour).",
        recommendation: "Enhance aeration and reduce decomposing organic waste inputs.",
        criteria: [
          "Very Poor: Strong sulfur/rotten-egg smell and black anoxic sediments.",
          "Poor: Dark reducing sediments and sluggish decay zones.",
          "Fair: Occasional localized anoxic pockets in pools.",
          "Good: Mostly oxidized, clean-smelling water and substrate.",
          "Very Good: Well-oxidized water column and healthy gravel/cobble bed.",
          "Excellent: Highly oxidized, clean ecosystem conditions."
        ]
      },
      {
        name: "Phosphate Levels",
        category: "Nutrients",
        description: "Visual cues of phosphorus enrichment (excessive filamentous algae/duckweed).",
        recommendation: "Minimize fertilizer runoff and adopt phosphate-free practices.",
        criteria: [
          "Very Poor: Severe algal blooms or dense floating weed mats.",
          "Poor: Heavy nuisance algae coating rocks.",
          "Fair: Moderate algal growth on sunlit substrates.",
          "Good: Light, natural biofilm growth.",
          "Very Good: Minimal nutrient enrichment signs.",
          "Excellent: Oligotrophic/natural low-phosphate balance."
        ]
      },
      {
        name: "Nitrate Levels",
        category: "Nutrients",
        description: "Catchment nitrogen pressure from fertilizers, stock, or septic runoff.",
        recommendation: "Establish vegetated riparian buffers to intercept agricultural/septic runoff.",
        criteria: [
          "Very Poor: Heavy fertilizer/effluent runoff directly entering waterway.",
          "Poor: Significant catchment nitrogen loading.",
          "Fair: Moderate agricultural or urban runoff pressure.",
          "Good: Buffered catchment with low nutrient leakage.",
          "Very Good: Intact riparian buffers controlling nitrogen.",
          "Excellent: Minimal anthropogenic nitrogen input."
        ]
      },
      {
        name: "Nitrite Levels",
        category: "Nutrients",
        description: "Fresh sewage/effluent or incomplete nitrification risk cues.",
        recommendation: "Inspect wastewater discharges, septic systems, and livestock access.",
        criteria: [
          "Very Poor: Direct raw effluent/stock waste contamination evident.",
          "Poor: Frequent nutrient/waste spikes downstream of discharges.",
          "Fair: Minor intermittent organic waste pressure.",
          "Good: Well-managed wastewater and stock exclusion.",
          "Very Good: Negligible effluent risk.",
          "Excellent: Zero waste or nitrite contamination signs."
        ]
      }
    ]
  },

  "freshwater-advanced": {
    id: "freshwater-advanced",
    domainId: "freshwater",
    title: "Freshwater Quality Monitoring",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "freshwater-basic",
    accent: "#01579b",
    reference: "Physicochemical Freshwater Thresholds",
    defaultCount: 7,
    presets: {
      healthy: { "Temperature": 5, "pH Level": 5, "Dissolved Oxygen": 5, "Conductivity": 5, "Total Dissolved Solids": 4, "Turbidity": 5, "Oxidation Reduction Potential": 4 },
      degraded: { "Temperature": 1, "pH Level": 1, "Dissolved Oxygen": 1, "Conductivity": 1, "Total Dissolved Solids": 1, "Turbidity": 1, "Oxidation Reduction Potential": 1 }
    },
    components: [
      {
        name: "Temperature",
        category: "Physical",
        description: "Water temperature (°C) measured in-situ.",
        recommendation: "Restore riparian canopy shade and manage thermal discharges.",
        criteria: [
          "Very Poor: > 30°C or < 2°C (extreme thermal stress).",
          "Poor: 25–30°C or 2–5°C.",
          "Fair: 22–25°C or 5–8°C.",
          "Good: 18–22°C or 8–10°C.",
          "Very Good: 15–18°C.",
          "Excellent: 10–15°C (optimal cool temperate freshwater)."
        ]
      },
      {
        name: "pH Level",
        category: "Chemistry",
        description: "Acidity/alkalinity measured in pH units.",
        recommendation: "Identify acidic/alkaline discharges and restore catchment buffering.",
        criteria: [
          "Very Poor: pH < 4.0 or > 10.0.",
          "Poor: pH 4.0–5.0 or 9.0–10.0.",
          "Fair: pH 5.0–6.0 or 8.5–9.0.",
          "Good: pH 6.0–6.5 or 8.0–8.5.",
          "Very Good: pH 6.5–7.0 or 7.5–8.0.",
          "Excellent: pH 7.0–7.5 (or site-natural neutral range)."
        ]
      },
      {
        name: "Dissolved Oxygen",
        category: "Chemistry",
        description: "Dissolved oxygen concentration (mg/L).",
        recommendation: "Increase aeration, protect riffles, and cut biochemical oxygen demand.",
        criteria: [
          "Very Poor: < 2 mg/L.",
          "Poor: 2–4 mg/L.",
          "Fair: 4–6 mg/L.",
          "Good: 6–8 mg/L.",
          "Very Good: 8–10 mg/L.",
          "Excellent: > 10 mg/L."
        ]
      },
      {
        name: "Conductivity",
        category: "Salinity",
        description: "Electrical conductivity (µS/cm).",
        recommendation: "Control salinity sources, agricultural drainage, and stormwater ions.",
        criteria: [
          "Very Poor: > 2000 µS/cm.",
          "Poor: 1500–2000 µS/cm.",
          "Fair: 1000–1500 µS/cm.",
          "Good: 500–1000 µS/cm.",
          "Very Good: 200–500 µS/cm.",
          "Excellent: < 200 µS/cm."
        ]
      },
      {
        name: "Total Dissolved Solids",
        category: "Chemistry",
        description: "Total dissolved solids concentration (mg/L).",
        recommendation: "Improve catchment filtration and reduce dissolved pollutant runoff.",
        criteria: [
          "Very Poor: > 1200 mg/L.",
          "Poor: 800–1200 mg/L.",
          "Fair: 500–800 mg/L.",
          "Good: 300–500 mg/L.",
          "Very Good: 100–300 mg/L.",
          "Excellent: < 100 mg/L."
        ]
      },
      {
        name: "Turbidity",
        category: "Physical",
        description: "Water clarity measured in Nephelometric Turbidity Units (NTU).",
        recommendation: "Implement erosion and sediment control across banks and roads.",
        criteria: [
          "Very Poor: > 100 NTU.",
          "Poor: 50–100 NTU.",
          "Fair: 25–50 NTU.",
          "Good: 10–25 NTU.",
          "Very Good: 5–10 NTU.",
          "Excellent: < 5 NTU."
        ]
      },
      {
        name: "Oxidation Reduction Potential",
        category: "Chemistry",
        description: "ORP measured in millivolts (mV).",
        recommendation: "Enhance flow aeration and reduce organic sludge accumulation.",
        criteria: [
          "Very Poor: < 150 mV.",
          "Poor: 150–200 mV.",
          "Fair: 200–300 mV.",
          "Good: 300–400 mV.",
          "Very Good: 400–450 mV.",
          "Excellent: > 450 mV."
        ]
      },
      {
        name: "Phosphate Levels",
        category: "Nutrients",
        description: "Soluble/total phosphate concentration (mg/L).",
        recommendation: "Minimize fertilizer runoff and eliminate phosphate-rich discharges.",
        criteria: [
          "Very Poor: > 2.0 mg/L.",
          "Poor: 1.0–2.0 mg/L.",
          "Fair: 0.5–1.0 mg/L.",
          "Good: 0.1–0.5 mg/L.",
          "Very Good: 0.05–0.1 mg/L.",
          "Excellent: < 0.05 mg/L."
        ]
      },
      {
        name: "Nitrate Levels",
        category: "Nutrients",
        description: "Nitrate concentration (mg/L).",
        recommendation: "Manage agricultural runoff and maintain vegetated riparian buffers.",
        criteria: [
          "Very Poor: > 10 mg/L.",
          "Poor: 5–10 mg/L.",
          "Fair: 2–5 mg/L.",
          "Good: 1–2 mg/L.",
          "Very Good: 0.5–1.0 mg/L.",
          "Excellent: < 0.5 mg/L."
        ]
      },
      {
        name: "Nitrite Levels",
        category: "Nutrients",
        description: "Nitrite concentration (mg/L).",
        recommendation: "Control fertilizer inputs and audit wastewater treatment efficacy.",
        criteria: [
          "Very Poor: > 1.0 mg/L.",
          "Poor: 0.5–1.0 mg/L.",
          "Fair: 0.2–0.5 mg/L.",
          "Good: 0.1–0.2 mg/L.",
          "Very Good: 0.05–0.1 mg/L.",
          "Excellent: < 0.05 mg/L."
        ]
      }
    ]
  },

  // =========================================================
  // 3. MARINE WATER MONITORING (Basic + Advanced)
  // =========================================================
  "marine-basic": {
    id: "marine-basic",
    domainId: "marine",
    title: "Marine Water Monitoring",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "marine-advanced",
    accent: "#00796b",
    reference: "Coastal & Marine Water Observations",
    defaultCount: 9,
    presets: {
      healthy: { "Temperature": 5, "pH Level": 5, "Dissolved Oxygen": 5, "Conductivity": 5, "Salinity": 5, "Total Dissolved Solids": 5, "Turbidity": 5, "Oxidation Reduction Potential": 4, "Seawater Specific Gravity": 5 },
      degraded: { "Temperature": 2, "pH Level": 2, "Dissolved Oxygen": 1, "Conductivity": 2, "Salinity": 2, "Total Dissolved Solids": 2, "Turbidity": 1, "Oxidation Reduction Potential": 2, "Seawater Specific Gravity": 2 }
    },
    components: [
      {
        name: "Temperature",
        category: "Physical",
        description: "Thermal stability and absence of warm effluent plumes.",
        recommendation: "Address thermal discharges and monitor marine heatwave stress.",
        criteria: [
          "Very Poor: Extreme thermal anomaly or warm outfall plume.",
          "Poor: Noticeable warming stressing kelp/intertidal biota.",
          "Fair: Moderate temperature shift above seasonal norms.",
          "Good: Near-normal seasonal coastal temperature.",
          "Very Good: Stable temperate marine temperature.",
          "Excellent: Ideal natural seasonal temperature regime."
        ]
      },
      {
        name: "pH Level",
        category: "Chemistry",
        description: "Alkaline buffering cues (absence of shell dissolution or acid runoff).",
        recommendation: "Monitor coastal acidification and acid-sulfate runoff inflows.",
        criteria: [
          "Very Poor: Severe pH anomaly from acid drainage or spills.",
          "Poor: Significant deviation harming calcifying organisms.",
          "Fair: Moderate coastal pH fluctuation.",
          "Good: Well-buffered marine conditions.",
          "Very Good: Stable slightly alkaline seawater.",
          "Excellent: Optimal natural marine pH buffering."
        ]
      },
      {
        name: "Dissolved Oxygen",
        category: "Chemistry",
        description: "Water circulation, wave mixing, and absence of hypoxic dead zones.",
        recommendation: "Reduce coastal nutrient loading and maintain tidal flushing.",
        criteria: [
          "Very Poor: Stagnant, hypoxic water with fish/invertebrate stress.",
          "Poor: Poor flushing and decaying algal accumulations.",
          "Fair: Moderate circulation with localized low-oxygen pockets.",
          "Good: Well-mixed coastal water supporting healthy marine life.",
          "Very Good: Strong tidal exchange and oxygenation.",
          "Excellent: High oxygenation throughout the water column."
        ]
      },
      {
        name: "Conductivity",
        category: "Salinity",
        description: "Stability of natural marine ionic balance vs. heavy freshwater/effluent plumes.",
        recommendation: "Manage stormwater surges and industrial brine/effluent discharges.",
        criteria: [
          "Very Poor: Severe disruption from stormwater floods or hypersaline brine.",
          "Poor: Strong freshwater or effluent dilution plume.",
          "Fair: Moderate estuarine/stormwater mixing.",
          "Good: Mostly stable coastal marine conductivity.",
          "Very Good: Consistent marine ionic balance.",
          "Excellent: Pristine open-coast marine conductivity."
        ]
      },
      {
        name: "Salinity",
        category: "Salinity",
        description: "Natural marine salinity balance (vs. freshwater inundation or hypersalinity).",
        recommendation: "Manage catchment freshwater surges and desalination/brine outfalls.",
        criteria: [
          "Very Poor: Extreme freshwater dilution or hypersaline discharge.",
          "Poor: Strong salinity stress for marine organisms.",
          "Fair: Moderate salinity fluctuation.",
          "Good: Typical nearshore salinity range.",
          "Very Good: Stable marine salinity.",
          "Excellent: Optimal natural marine salinity (~35 ppt equivalent)."
        ]
      },
      {
        name: "Total Dissolved Solids",
        category: "Chemistry",
        description: "Overall dissolved salt and contaminant stability in seawater.",
        recommendation: "Control land-based pollutant runoff and marine discharges.",
        criteria: [
          "Very Poor: Heavy pollutant/effluent plume altering seawater chemistry.",
          "Poor: Significant urban/industrial dissolved input.",
          "Fair: Moderate coastal runoff influence.",
          "Good: Low land-based contaminant signals.",
          "Very Good: Very clean nearshore seawater.",
          "Excellent: Pristine natural marine dissolved profile."
        ]
      },
      {
        name: "Turbidity",
        category: "Physical",
        description: "Visual clarity of coastal water and light penetration to seagrass/kelp.",
        recommendation: "Control coastal sediment runoff, dredging plumes, and bank erosion.",
        criteria: [
          "Very Poor: Extremely murky water blocking light to reefs/seagrass.",
          "Poor: Heavy sediment or algal cloudiness.",
          "Fair: Moderately turbid coastal water.",
          "Good: Mostly clear water with good light penetration.",
          "Very Good: Very clear marine water.",
          "Excellent: Crystal-clear water supporting healthy seagrass and reefs."
        ]
      },
      {
        name: "Oxidation Reduction Potential",
        category: "Chemistry",
        description: "Cleanliness of marine sediments and absence of anoxic sulfidic zones.",
        recommendation: "Improve tidal circulation and reduce organic/sewage loading.",
        criteria: [
          "Very Poor: Black anoxic marine mud with strong sulfide odour.",
          "Poor: Reducing conditions under organic buildup.",
          "Fair: Occasional localized anoxic patches.",
          "Good: Well-oxidized water and clean seafloor.",
          "Very Good: Strong oxidizing conditions.",
          "Excellent: Optimal clean, well-flushed marine environment."
        ]
      },
      {
        name: "Seawater Specific Gravity",
        category: "Physical",
        description: "Stability of seawater density supporting marine buoyancy and osmoregulation.",
        recommendation: "Monitor freshwater stormwater plumes and brine outfalls.",
        criteria: [
          "Very Poor: Extreme density anomaly disrupting marine organisms.",
          "Poor: Strong freshwater or hypersaline stratification.",
          "Fair: Moderate density variability.",
          "Good: Near-normal coastal seawater density.",
          "Very Good: Stable marine specific gravity.",
          "Excellent: Ideal natural seawater density."
        ]
      }
    ]
  },

  "marine-advanced": {
    id: "marine-advanced",
    domainId: "marine",
    title: "Marine Water Monitoring",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "marine-basic",
    accent: "#004d40",
    reference: "Quantitative Marine Water Thresholds",
    defaultCount: 9,
    presets: {
      healthy: { "Temperature": 5, "pH Level": 5, "Dissolved Oxygen": 5, "Conductivity": 5, "Salinity": 5, "Total Dissolved Solids": 5, "Turbidity": 5, "Oxidation Reduction Potential": 4, "Seawater Specific Gravity": 5 },
      degraded: { "Temperature": 1, "pH Level": 1, "Dissolved Oxygen": 1, "Conductivity": 1, "Salinity": 1, "Total Dissolved Solids": 1, "Turbidity": 1, "Oxidation Reduction Potential": 1, "Seawater Specific Gravity": 1 }
    },
    components: [
      {
        name: "Temperature",
        category: "Physical",
        description: "Sea surface / water column temperature (°C).",
        recommendation: "Monitor thermal anomalies and mitigate warm coastal discharges.",
        criteria: [
          "Very Poor: > 30°C or < 4°C (severe thermal stress).",
          "Poor: 25–30°C or 4–7°C.",
          "Fair: 22–25°C or 7–10°C.",
          "Good: 18–22°C.",
          "Very Good: 10–14°C.",
          "Excellent: 14–18°C (optimal temperate marine range)."
        ]
      },
      {
        name: "pH Level",
        category: "Chemistry",
        description: "Marine seawater pH.",
        recommendation: "Monitor acidification trends and coastal acid-runoff events.",
        criteria: [
          "Very Poor: < 7.5 or > 8.6.",
          "Poor: 7.5–7.7 or 8.4–8.6.",
          "Fair: 7.7–7.9 or 8.3–8.4.",
          "Good: 7.9–8.0.",
          "Very Good: 8.0–8.1.",
          "Excellent: 8.1–8.3 (natural seawater optimum)."
        ]
      },
      {
        name: "Dissolved Oxygen",
        category: "Chemistry",
        description: "Dissolved oxygen concentration (mg/L).",
        recommendation: "Reduce nutrient eutrophication and protect tidal exchange.",
        criteria: [
          "Very Poor: < 2 mg/L.",
          "Poor: 2–4 mg/L.",
          "Fair: 4–6 mg/L.",
          "Good: 6–7.5 mg/L.",
          "Very Good: 7.5–9 mg/L.",
          "Excellent: > 9 mg/L."
        ]
      },
      {
        name: "Conductivity",
        category: "Salinity",
        description: "Seawater conductivity (mS/cm; open ocean ~50–55 mS/cm).",
        recommendation: "Manage stormwater dilution plumes and hypersaline discharges.",
        criteria: [
          "Very Poor: < 15 or > 65 mS/cm.",
          "Poor: 15–25 or 60–65 mS/cm.",
          "Fair: 25–35 or 57–60 mS/cm.",
          "Good: 35–45 mS/cm.",
          "Very Good: 45–50 mS/cm.",
          "Excellent: 50–56 mS/cm (normal seawater)."
        ]
      },
      {
        name: "Salinity",
        category: "Salinity",
        description: "Practical salinity (ppt; normal marine ~33–36 ppt).",
        recommendation: "Control stormwater freshwater surges and brine outfalls.",
        criteria: [
          "Very Poor: < 15 ppt or > 42 ppt.",
          "Poor: 15–22 ppt or 39–42 ppt.",
          "Fair: 22–28 ppt or 37–39 ppt.",
          "Good: 28–31 ppt.",
          "Very Good: 31–33 ppt.",
          "Excellent: 33–36 ppt (typical marine seawater)."
        ]
      },
      {
        name: "Total Dissolved Solids",
        category: "Chemistry",
        description: "Marine TDS (mg/L; normal seawater ~33,000–36,000 mg/L).",
        recommendation: "Monitor land-based runoff dilution and industrial brine inputs.",
        criteria: [
          "Very Poor: < 15,000 or > 42,000 mg/L.",
          "Poor: 15,000–22,000 or 39,000–42,000 mg/L.",
          "Fair: 22,000–28,000 or 37,000–39,000 mg/L.",
          "Good: 28,000–31,000 mg/L.",
          "Very Good: 31,000–33,000 mg/L.",
          "Excellent: 33,000–36,000 mg/L."
        ]
      },
      {
        name: "Turbidity",
        category: "Physical",
        description: "Water clarity in NTU.",
        recommendation: "Implement catchment sediment control and manage coastal dredging.",
        criteria: [
          "Very Poor: > 100 NTU.",
          "Poor: 50–100 NTU.",
          "Fair: 25–50 NTU.",
          "Good: 10–25 NTU.",
          "Very Good: 5–10 NTU.",
          "Excellent: < 5 NTU."
        ]
      },
      {
        name: "Oxidation Reduction Potential",
        category: "Chemistry",
        description: "ORP in millivolts (mV).",
        recommendation: "Improve circulation and reduce organic effluent enrichment.",
        criteria: [
          "Very Poor: < 100 mV.",
          "Poor: 100–200 mV.",
          "Fair: 200–300 mV.",
          "Good: 300–400 mV.",
          "Very Good: 400–500 mV.",
          "Excellent: > 500 mV."
        ]
      },
      {
        name: "Seawater Specific Gravity",
        category: "Physical",
        description: "Specific gravity (normal marine ~1.024–1.027).",
        recommendation: "Track freshwater stormwater mixing and brine stratification.",
        criteria: [
          "Very Poor: < 1.010 or > 1.032.",
          "Poor: 1.010–1.016 or 1.029–1.032.",
          "Fair: 1.016–1.020 or 1.027–1.029.",
          "Good: 1.020–1.022.",
          "Very Good: 1.022–1.024.",
          "Excellent: 1.024–1.027."
        ]
      }
    ]
  },

  // =========================================================
  // 4. RIPARIAN HEALTH (Basic + Advanced)
  // =========================================================
  "riparian-basic": {
    id: "riparian-basic",
    domainId: "riparian",
    title: "Riparian Health Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "riparian-advanced",
    accent: "#8B4513",
    reference: "Introductory Riparian Indicators",
    defaultCount: 6,
    presets: {
      healthy: { "Vegetation Diversity": 5, "Water Quality": 4, "Bank Stability": 5, "Invasive Species": 4, "Habitat Connectivity": 5, "Aquatic Habitat": 4 },
      degraded: { "Vegetation Diversity": 1, "Water Quality": 2, "Bank Stability": 1, "Invasive Species": 1, "Habitat Connectivity": 1, "Aquatic Habitat": 2 }
    },
    components: [
      {
        name: "Vegetation Diversity",
        category: "Biodiversity",
        description: "Evaluates the diversity and abundance of native riparian vegetation.",
        recommendation: "Plant multi-storey native riparian trees, shrubs, and sedges.",
        criteria: [
          "Very Poor: Very low native vegetation diversity and abundance.",
          "Poor: Low diversity with significant structural gaps.",
          "Fair: Moderate diversity with some missing storeys.",
          "Good: Good native diversity with minor limitations.",
          "Very Good: Very good multi-storey native riparian vegetation.",
          "Excellent: Optimal native diversity and abundance."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Assesses water clarity and pollution signs in the riparian corridor.",
        recommendation: "Reduce runoff inputs and fence livestock out of waterways.",
        criteria: [
          "Very Poor: Very poor water quality with high pollution and poor clarity.",
          "Poor: Poor water quality with significant turbidity or runoff.",
          "Fair: Moderate water quality with acceptable clarity.",
          "Good: Good water quality with minor pollution signs.",
          "Very Good: Very good water quality and clarity.",
          "Excellent: Clean, clear water with no visible pollution."
        ]
      },
      {
        name: "Bank Stability",
        category: "Physical",
        description: "Measures riverbank stability and extent of undercutting or slumping.",
        recommendation: "Stabilize banks with deep-rooted native sedges/trees and stock exclusion.",
        criteria: [
          "Very Poor: Very poor bank stability with severe active erosion.",
          "Poor: Poor bank stability with significant slumping.",
          "Fair: Moderate stability with localized erosion.",
          "Good: Good bank stability with minor erosion.",
          "Very Good: Very good stability with minimal erosion.",
          "Excellent: Stable, well-vegetated banks with no erosion."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Tracks the presence and impact of riparian weeds (e.g. willows, blackberry).",
        recommendation: "Manage invasive weeds progressively while replacing with natives.",
        criteria: [
          "Very Poor: Very high weed infestation dominating banks.",
          "Poor: High presence of invasive species with significant impacts.",
          "Fair: Moderate invasive species presence.",
          "Good: Low presence of invasive species.",
          "Very Good: Very low presence with minimal impact.",
          "Excellent: No invasive species observed."
        ]
      },
      {
        name: "Habitat Connectivity",
        category: "Habitat",
        description: "Evaluates longitudinal continuity of riparian vegetation for wildlife movement.",
        recommendation: "Reconnect fragmented riparian strips to form continuous wildlife corridors.",
        criteria: [
          "Very Poor: Highly fragmented corridor limiting wildlife movement.",
          "Poor: Broken riparian strip with major gaps.",
          "Fair: Moderate connectivity with occasional gaps.",
          "Good: Good connectivity with minor breaks.",
          "Very Good: Nearly continuous vegetated corridor.",
          "Excellent: Continuous, well-connected riparian corridor."
        ]
      },
      {
        name: "Aquatic Habitat",
        category: "Habitat",
        description: "Assesses instream wood, overhanging cover, riffles, and pools.",
        recommendation: "Retain large woody debris and overhanging bank vegetation.",
        criteria: [
          "Very Poor: Very poor aquatic habitat quality and quantity.",
          "Poor: Significant limitations in instream cover and pools.",
          "Fair: Moderate aquatic habitat structure.",
          "Good: Good instream cover and pool-riffle diversity.",
          "Very Good: Very good aquatic habitat with minimal disturbance.",
          "Excellent: Diverse, complex instream habitat supporting aquatic life."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Measures clearing, stock access, vehicles, and rubbish along banks.",
        recommendation: "Install riparian fencing, off-stream water points, and buffer zones.",
        criteria: [
          "Very Poor: Severe clearing, trampling, or pollution along banks.",
          "Poor: High human/livestock disturbance.",
          "Fair: Moderate human impact.",
          "Good: Low impact with buffer protection.",
          "Very Good: Very minimal disturbance.",
          "Excellent: Well-protected riparian zone."
        ]
      },
      {
        name: "Wildlife Presence",
        category: "Biodiversity",
        description: "Observes presence of frogs, platypus/water rats, birds, and macroinvertebrates.",
        recommendation: "Protect breeding/foraging microhabitats and maintain water quality.",
        criteria: [
          "Very Poor: Very low presence of indicator riparian wildlife.",
          "Poor: Low wildlife presence.",
          "Fair: Moderate presence of common species.",
          "Good: Good presence of key riparian species.",
          "Very Good: Very good wildlife diversity.",
          "Excellent: Rich, thriving riparian wildlife community."
        ]
      }
    ]
  },

  "riparian-advanced": {
    id: "riparian-advanced",
    domainId: "riparian",
    title: "Riparian Health Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "riparian-basic",
    accent: "#6d360d",
    reference: "Quantitative Riparian Indicators",
    defaultCount: 6,
    presets: {
      healthy: { "Vegetation Diversity": 5, "Water Quality": 4, "Bank Stability": 5, "Invasive Species": 4, "Habitat Connectivity": 5, "Aquatic Habitat": 4 },
      degraded: { "Vegetation Diversity": 1, "Water Quality": 1, "Bank Stability": 1, "Invasive Species": 1, "Habitat Connectivity": 1, "Aquatic Habitat": 1 }
    },
    components: [
      {
        name: "Vegetation Diversity",
        category: "Biodiversity",
        description: "Percentage native vegetation cover along the riparian zone.",
        recommendation: "Revegetate bare banks to exceed 80% native multi-storey cover.",
        criteria: [
          "Very Poor: < 20% native vegetation cover.",
          "Poor: 20–40% native vegetation cover.",
          "Fair: 40–60% native vegetation cover.",
          "Good: 60–80% native vegetation cover.",
          "Very Good: 80–95% native vegetation cover.",
          "Excellent: > 95% native vegetation cover, no invasives."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Measured via Dissolved Oxygen (mg/L) and Turbidity (NTU).",
        recommendation: "Install riparian sediment buffers and reduce nutrient runoff.",
        criteria: [
          "Very Poor: DO < 2 mg/L, turbidity > 100 NTU.",
          "Poor: DO 2–4 mg/L, turbidity 50–100 NTU.",
          "Fair: DO 4–6 mg/L, turbidity 25–50 NTU.",
          "Good: DO 6–8 mg/L, turbidity 10–25 NTU.",
          "Very Good: DO 8–10 mg/L, turbidity 5–10 NTU.",
          "Excellent: DO > 10 mg/L, turbidity < 5 NTU."
        ]
      },
      {
        name: "Bank Stability",
        category: "Physical",
        description: "Percentage of surveyed riverbanks showing instability/erosion.",
        recommendation: "Stabilize eroding banks (< 10% unstable) via bioengineering and fencing.",
        criteria: [
          "Very Poor: Severe erosion; > 50% of banks unstable.",
          "Poor: Significant erosion; 30–50% of banks unstable.",
          "Fair: Moderate erosion; 10–30% of banks unstable.",
          "Good: Minor erosion; 5–10% of banks unstable.",
          "Very Good: Very minor erosion; 1–5% of banks unstable.",
          "Excellent: No erosion; 100% stable banks."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Percentage of riparian area occupied by invasive species.",
        recommendation: "Implement staged weed removal and immediate native infill planting.",
        criteria: [
          "Very Poor: > 50% area covered by invasive species.",
          "Poor: 30–50% area covered by invasive species.",
          "Fair: 10–30% area covered by invasive species.",
          "Good: 5–10% area covered by invasive species.",
          "Very Good: 1–5% area covered by invasive species.",
          "Excellent: 0% invasive species present."
        ]
      },
      {
        name: "Habitat Connectivity",
        category: "Habitat",
        description: "Percentage longitudinal continuity of riparian corridor.",
        recommendation: "Bridge cleared gaps to achieve > 80% corridor connectivity.",
        criteria: [
          "Very Poor: < 20% connectivity.",
          "Poor: 20–40% connectivity.",
          "Fair: 40–60% connectivity.",
          "Good: 60–80% connectivity.",
          "Very Good: 80–95% connectivity.",
          "Excellent: > 95% connectivity."
        ]
      },
      {
        name: "Aquatic Habitat",
        category: "Habitat",
        description: "Percentage of stream reach with intact instream habitat structure.",
        recommendation: "Protect instream woody debris and restore pool-riffle sequences.",
        criteria: [
          "Very Poor: < 20% of aquatic habitat in good condition.",
          "Poor: 20–40% in good condition.",
          "Fair: 40–60% in good condition.",
          "Good: 60–80% in good condition.",
          "Very Good: 80–95% in good condition.",
          "Excellent: > 95% in good condition."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Extent of physical disturbance or clearing within buffer width.",
        recommendation: "Enforce minimum 20–30 m vegetated riparian buffer setbacks.",
        criteria: [
          "Very Poor: Severe disturbance across > 50% of buffer.",
          "Poor: Significant disturbance across 30–50% of buffer.",
          "Fair: Moderate disturbance across 15–30% of buffer.",
          "Good: Minor disturbance (< 15%).",
          "Very Good: Negligible disturbance (< 5%).",
          "Excellent: Undisturbed protected riparian buffer."
        ]
      },
      {
        name: "Wildlife Presence",
        category: "Biodiversity",
        description: "Percentage of expected regional indicator wildlife species recorded.",
        recommendation: "Maintain monitoring transects and protect critical nesting/foraging trees.",
        criteria: [
          "Very Poor: < 20% of key wildlife species present.",
          "Poor: 20–40% of key wildlife species present.",
          "Fair: 40–60% of key wildlife species present.",
          "Good: 60–80% of key wildlife species present.",
          "Very Good: 80–95% of key wildlife species present.",
          "Excellent: > 95% of key wildlife species present."
        ]
      }
    ]
  },

  // =========================================================
  // 5. WETLAND HEALTH (Basic + Advanced)
  // =========================================================
  "wetland-basic": {
    id: "wetland-basic",
    domainId: "wetland",
    title: "Wetland Health Assessment",
    tier: "Basic",
    tierLabel: "Basic (Qualitative)",
    partnerId: "wetland-advanced",
    accent: "#6d4c41",
    reference: "Introductory Wetland Condition Indicators",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 4, "Fauna Presence": 5, "Invasive Species": 4, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 1, "Water Quality": 2, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 2, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Measures the variety of aquatic and emergent plant species in the wetland.",
        recommendation: "Increase wetland habitat zonation and protect native sedges and aquatics.",
        criteria: [
          "Very Poor: Very few plant species present, indicating a highly degraded wetland.",
          "Poor: Low plant diversity, with only a few species dominating.",
          "Fair: Moderate plant diversity, but some species are underrepresented.",
          "Good: High plant diversity, with a balanced representation of species.",
          "Very Good: Very high plant diversity, indicating a healthy, resilient wetland.",
          "Excellent: Exceptional plant diversity, with a wide variety of species thriving."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Assesses water clarity, hydrology, and absence of eutrophication.",
        recommendation: "Reduce nutrient/sediment inflows and maintain natural wetting-drying cycles.",
        criteria: [
          "Very Poor: Very poor water quality with high pollutants or stagnant algal blooms.",
          "Poor: Poor water quality with noticeable pollution.",
          "Fair: Moderate water quality with some runoff impacts.",
          "Good: Good water quality with low pollutant levels.",
          "Very Good: Very good water quality with minimal pollution.",
          "Excellent: Excellent water quality with no detectable pollutants."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Evaluates frogs, waterbirds, macroinvertebrates, and key wetland fauna.",
        recommendation: "Protect wetland breeding habitats and surrounding buffer vegetation.",
        criteria: [
          "Very Poor: Very few key animal species present.",
          "Poor: Low presence of key animal species.",
          "Fair: Moderate presence, some guilds underrepresented.",
          "Good: Good presence with balanced representation.",
          "Very Good: Very good fauna presence indicating a healthy wetland.",
          "Excellent: Exceptional fauna presence with wide variety thriving."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Monitors invasive aquatic/terrestrial weeds and pest fish/fauna.",
        recommendation: "Control invasive weeds and pests early before monocultures form.",
        criteria: [
          "Very Poor: High impact and spread of invasive species.",
          "Poor: Significant presence causing noticeable harm.",
          "Fair: Moderate presence with some impact.",
          "Good: Low presence with minimal impact.",
          "Very Good: Very low presence with negligible impact.",
          "Excellent: No presence of invasive species."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Assesses extent, cover, and vitality of emergent/submerged vegetation.",
        recommendation: "Restore native wetland buffers and prevent drainage or clearing.",
        criteria: [
          "Very Poor: Very poor vegetation health with low coverage and vitality.",
          "Poor: Poor vegetation health with suboptimal coverage.",
          "Fair: Moderate vegetation health with acceptable coverage.",
          "Good: Good vegetation health with strong coverage.",
          "Very Good: Very good vegetation health and vitality.",
          "Excellent: Exceptional vegetation health and structural complexity."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Evaluates artificial drainage, infilling, grazing, and runoff impacts.",
        recommendation: "Protect natural hydrology, establish buffers, and exclude uncontrolled stock.",
        criteria: [
          "Very Poor: Severe drainage, infilling, or pollution impacts.",
          "Poor: Significant negative impact from human activities.",
          "Fair: Moderate negative impact with localized harm.",
          "Good: Low negative impact with minimal harm.",
          "Very Good: Very low negative impact.",
          "Excellent: Well-protected wetland with intact hydrology."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Measures variety of open water, mudflat, sedgeland, and fringe habitats.",
        recommendation: "Protect hydrological diversity and restore degraded wetland margins.",
        criteria: [
          "Very Poor: Very limited habitat availability and poor quality.",
          "Poor: Limited habitat availability.",
          "Fair: Moderate habitat availability.",
          "Good: Good variety and quality of wetland habitats.",
          "Very Good: Very good habitat mosaic.",
          "Excellent: Exceptional habitat diversity in optimal condition."
        ]
      }
    ]
  },

  "wetland-advanced": {
    id: "wetland-advanced",
    domainId: "wetland",
    title: "Wetland Health Assessment",
    tier: "Advanced",
    tierLabel: "Advanced (Quantitative)",
    partnerId: "wetland-basic",
    accent: "#4e342e",
    reference: "Quantitative Wetland Condition Metrics",
    defaultCount: 6,
    presets: {
      healthy: { "Plant Diversity": 5, "Water Quality": 4, "Fauna Presence": 5, "Invasive Species": 4, "Vegetation Health": 5, "Human Impact": 4 },
      degraded: { "Plant Diversity": 1, "Water Quality": 1, "Fauna Presence": 1, "Invasive Species": 1, "Vegetation Health": 1, "Human Impact": 1 }
    },
    components: [
      {
        name: "Plant Diversity",
        category: "Biodiversity",
        description: "Native wetland plant species richness recorded across zones.",
        recommendation: "Survey wetland transects seasonally and restore missing native zones.",
        criteria: [
          "Very Poor: < 5 native wetland plant species.",
          "Poor: 5–10 native wetland plant species.",
          "Fair: 11–18 native wetland plant species.",
          "Good: 19–25 native wetland plant species.",
          "Very Good: 26–35 native wetland plant species.",
          "Excellent: > 35 native wetland plant species."
        ]
      },
      {
        name: "Water Quality",
        category: "Water",
        description: "Measured via Dissolved Oxygen (mg/L), pH, and Turbidity (NTU).",
        recommendation: "Install sediment basins/vegetated swales upstream of wetland inflows.",
        criteria: [
          "Very Poor: DO < 2 mg/L, pH < 5 or > 9, turbidity > 100 NTU.",
          "Poor: DO 2–4 mg/L, pH 5–6 or 8.5–9, turbidity 50–100 NTU.",
          "Fair: DO 4–6 mg/L, pH 6–6.5 or 8–8.5, turbidity 25–50 NTU.",
          "Good: DO 6–8 mg/L, pH 6.5–8.0, turbidity 10–25 NTU.",
          "Very Good: DO 8–10 mg/L, pH 6.8–7.8, turbidity 5–10 NTU.",
          "Excellent: DO > 10 mg/L, pH 6.8–7.5, turbidity < 5 NTU."
        ]
      },
      {
        name: "Fauna Presence",
        category: "Biodiversity",
        description: "Percentage of expected indicator frog/bird/invertebrate guilds recorded.",
        recommendation: "Protect frog calling/breeding habitat and monitor aquatic macroinvertebrates.",
        criteria: [
          "Very Poor: < 20% of expected indicator fauna guilds present.",
          "Poor: 20–40% present.",
          "Fair: 40–60% present.",
          "Good: 60–80% present.",
          "Very Good: 80–90% present.",
          "Excellent: > 90% of indicator fauna guilds thriving."
        ]
      },
      {
        name: "Invasive Species",
        category: "Threats",
        description: "Percentage of wetland area occupied by invasive weeds or pests.",
        recommendation: "Target invasive species exceeding 10% cover with wetland-safe control.",
        criteria: [
          "Very Poor: > 50% of wetland area affected.",
          "Poor: 30–50% affected.",
          "Fair: 15–30% affected.",
          "Good: 5–15% affected.",
          "Very Good: 1–5% affected.",
          "Excellent: < 1% invasive cover."
        ]
      },
      {
        name: "Vegetation Health",
        category: "Habitat",
        description: "Percentage native emergent/submerged cover across wetland zones.",
        recommendation: "Maintain hydrological regime and revegetate bare/degraded margins.",
        criteria: [
          "Very Poor: < 20% native vegetation cover.",
          "Poor: 20–40% native cover.",
          "Fair: 40–60% native cover.",
          "Good: 60–80% native cover.",
          "Very Good: 80–90% native cover.",
          "Excellent: > 90% healthy native wetland cover."
        ]
      },
      {
        name: "Human Impact",
        category: "Threats",
        description: "Percentage of wetland/buffer area altered by drains, fill, or grazing.",
        recommendation: "Decommission artificial drains where feasible and enforce 30 m buffers.",
        criteria: [
          "Very Poor: > 50% of wetland/buffer hydrologically or physically altered.",
          "Poor: 30–50% altered.",
          "Fair: 15–30% altered.",
          "Good: 5–15% altered.",
          "Very Good: 1–5% altered.",
          "Excellent: < 1% alteration; intact natural hydrology."
        ]
      },
      {
        name: "Habitat Availability",
        category: "Habitat",
        description: "Percentage of wetland retaining intact multi-zone microhabitats.",
        recommendation: "Restore shallow littoral margins and protect fringing woodland/shrubland.",
        criteria: [
          "Very Poor: < 20% intact suitable wetland habitat.",
          "Poor: 20–40% intact habitat.",
          "Fair: 40–60% intact habitat.",
          "Good: 60–80% intact habitat.",
          "Very Good: 80–90% intact habitat.",
          "Excellent: > 90% intact multi-zone wetland habitat."
        ]
      }
    ]
  }
});
