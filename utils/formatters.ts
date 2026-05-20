export function formatWeight(grams: number, units: "metric" | "imperial"): string {
  if (units === "imperial") {
    const oz = grams / 28.3495;
    return oz >= 16
      ? `${(oz / 16).toFixed(2)} lb`
      : `${oz.toFixed(1)} oz`;
  }
  return grams >= 1000
    ? `${(grams / 1000).toFixed(3)} kg`
    : `${grams.toFixed(1)} g`;
}

export function formatVolume(cm3: number, units: "metric" | "imperial"): string {
  if (units === "imperial") {
    const flOz = cm3 / 29.5735;
    return `${flOz.toFixed(1)} fl oz`;
  }
  return cm3 >= 1000
    ? `${(cm3 / 1000).toFixed(3)} L`
    : `${cm3.toFixed(1)} cm³`;
}

export function formatDensity(gcm3: number): string {
  return `${gcm3.toFixed(3)} g/cm³`;
}

export function getMaterialName(density: number): string {
  if (density < 0.1)  return "Very light (foam/air)";
  if (density < 0.5)  return "Light (wood/food)";
  if (density < 1.0)  return "Medium (food/plastic)";
  if (density < 1.5)  return "Dense (food/ceramic)";
  if (density < 3.0)  return "Heavy (glass/mineral)";
  if (density < 8.0)  return "Metal (aluminum/copper)";
  return "Very dense (steel/lead)";
}
