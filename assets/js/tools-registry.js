window.ECO_TOOLS = window.ECO_TOOLS || {};
window.registerEcoTools = function (toolsMap) {
  Object.assign(window.ECO_TOOLS, toolsMap);
};

window.ECO_DOMAINS = [
  // Aquatic & Marine
  {
    domainId: "coastal",
    title: "Coastal Ecosystem Health",
    category: "Aquatic & Marine",
    reference: "Tasmanian Coastal Works Manual",
    accent: "#1e88e5",
    summary: "Assess foreshore vegetation, coastal water quality, erosion, and climate resilience.",
    tiers: { basic: "coastal-basic", advanced: "coastal-advanced" }
  },
  {
    domainId: "freshwater",
    title: "Freshwater Quality Monitoring",
    category: "Aquatic & Marine",
    reference: "Physicochemical Stream Indicators",
    accent: "#0288d1",
    summary: "Track stream temperature, pH, dissolved oxygen, conductivity, turbidity, and nutrients.",
    tiers: { basic: "freshwater-basic", advanced: "freshwater-advanced" }
  },
  {
    domainId: "marine",
    title: "Marine Water Monitoring",
    category: "Aquatic & Marine",
    reference: "Coastal & Marine Water Indicators",
    accent: "#00796b",
    summary: "Evaluate marine temperature, pH, dissolved oxygen, salinity, turbidity, and ORP.",
    tiers: { basic: "marine-basic", advanced: "marine-advanced" }
  },
  {
    domainId: "riparian",
    title: "Riparian Health Assessment",
    category: "Aquatic & Marine",
    reference: "Riparian Zone Indicators",
    accent: "#8B4513",
    summary: "Assess riverbank stability, native riparian vegetation, connectivity, and aquatic habitat.",
    tiers: { basic: "riparian-basic", advanced: "riparian-advanced" }
  },
  {
    domainId: "wetland",
    title: "Wetland Health Assessment",
    category: "Aquatic & Marine",
    reference: "Wetland Condition Indicators",
    accent: "#6d4c41",
    summary: "Evaluate wetland flora, water quality, fauna presence, weeds, and habitat structure.",
    tiers: { basic: "wetland-basic", advanced: "wetland-advanced" }
  },

  // Terrestrial & Vegetation
  {
    domainId: "ecosystem",
    title: "Ecosystem Health Assessment",
    category: "Terrestrial & Vegetation",
    reference: "General Ecosystem Condition",
    accent: "#2e7d32",
    summary: "Evaluate species richness, habitat connectivity, water, soil, and disturbance.",
    tiers: { basic: "ecosystem-basic", advanced: "ecosystem-advanced" }
  },
  {
    domainId: "forest",
    title: "Forest Health Assessment",
    category: "Terrestrial & Vegetation",
    reference: "Forest Stand & Canopy Indicators",
    accent: "#4b5320",
    summary: "Assess tree density (trees/ha), canopy cover, biodiversity, soil health, and weeds.",
    tiers: { basic: "forest-basic", advanced: "forest-advanced" }
  },
  {
    domainId: "alpine",
    title: "Alpine Heathland Assessment",
    category: "Terrestrial & Vegetation",
    reference: "From Forest to Fjaeldmark (TAS)",
    accent: "#00695c",
    summary: "Monitor sensitive alpine heathlands, cushion plants, peat erosion, and climate impacts.",
    tiers: { basic: "alpine-basic", advanced: "alpine-advanced" }
  },
  {
    domainId: "grassland",
    title: "Lowland Grassland Assessment",
    category: "Terrestrial & Vegetation",
    reference: "Lowland Native Grasslands of Tasmania",
    accent: "#388e3c",
    summary: "Evaluate native tussock grasslands, inter-tussock forbs, weed invasion, and grazing impact.",
    tiers: { basic: "grassland-basic", advanced: "grassland-advanced" }
  },

  // Land Use & Impact
  {
    domainId: "soil",
    title: "Soil Health Assessment",
    category: "Land Use & Impact",
    reference: "Metric Soil Health Indicators",
    accent: "#795548",
    summary: "Evaluate soil pH, organic matter, N-P-K nutrients, compaction (kPa), moisture, and biota.",
    tiers: { basic: "soil-basic", advanced: "soil-advanced" }
  },
  {
    domainId: "farm",
    title: "Farm Health Assessment",
    category: "Land Use & Impact",
    reference: "Agroecological & NRM Indicators",
    accent: "#a0522d",
    summary: "Assess soil, water use efficiency, crop biodiversity, biosecurity, and native shelterbelts.",
    tiers: { basic: "farm-basic", advanced: "farm-advanced" }
  },
  {
    domainId: "biosecurity",
    title: "Biosecurity Assessment",
    category: "Land Use & Impact",
    reference: "Pest, Weed & Pathogen Risk",
    accent: "#8b0000",
    summary: "Identify pest and disease prevalence, quarantine hygiene, invasive spread, and risk.",
    tiers: { basic: "biosecurity-basic", advanced: "biosecurity-advanced" }
  },
  {
    domainId: "eia",
    title: "Environmental Impact Assessment",
    category: "Land Use & Impact",
    reference: "Project Impact Screening",
    accent: "#2e7d32",
    summary: "Screen project impacts on air, water, land, biodiversity, heritage, noise, and waste.",
    tiers: { basic: "eia-basic", advanced: "eia-advanced" }
  }

  /* Commented out to match original index.html — uncomment when ready to publish:
  ,{
    domainId: "bushfire",
    title: "Home Bushfire Preparedness",
    category: "Land Use & Impact",
    reference: "Property Bushfire Readiness",
    accent: "#e64a19",
    summary: "Evaluate defensible space, roof/wall resilience, gutter maintenance, water, and escape routes.",
    tiers: { basic: "bushfire-basic", advanced: "bushfire-advanced" }
  }
  */
];
