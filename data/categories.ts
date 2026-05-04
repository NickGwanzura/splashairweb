export interface SpareCategory {
  id: string
  label: string
  slug: string
  icon: string
  count: number
}

export const spareCategories: SpareCategory[] = [
  { id: 'air-curtains', label: 'Air Curtains', slug: 'air-curtains', icon: '💨', count: 8 },
  { id: 'armourflex', label: 'Armourflex Insulation', slug: 'armourflex-insulation', icon: '🔵', count: 12 },
  { id: 'axial-fans', label: 'Axial Fans', slug: 'axial-fans', icon: '🌀', count: 15 },
  { id: 'brackets', label: 'Brackets & Supports', slug: 'brackets', icon: '🔩', count: 22 },
  { id: 'compressors-rotary', label: 'Compressors — Rotary', slug: 'compressors-rotary', icon: '⚙️', count: 18 },
  { id: 'compressors-scroll', label: 'Compressors — Scroll', slug: 'compressors-scroll', icon: '⚙️', count: 14 },
  { id: 'copper-fittings', label: 'Copper Fittings', slug: 'copper-fittings', icon: '🔧', count: 45 },
  { id: 'copper-tubing', label: 'Copper Tubing', slug: 'copper-tubing', icon: '📏', count: 20 },
  { id: 'condensate-pumps', label: 'Condensate Pumps', slug: 'condensate-pumps', icon: '💧', count: 9 },
  { id: 'condenser-fan-motors', label: 'Condenser Fan Motors', slug: 'condenser-fan-motors', icon: '🔌', count: 16 },
  { id: 'contractor-tools', label: 'Contractor Tools', slug: 'contractor-tools', icon: '🛠️', count: 35 },
  { id: 'driers', label: 'Filter Driers', slug: 'driers', icon: '🔄', count: 11 },
  { id: 'duct-clamps', label: 'Duct Clamps', slug: 'duct-clamps', icon: '📎', count: 18 },
  { id: 'gas-refrigerants', label: 'Gas Refrigerants', slug: 'gas-refrigerants', icon: '🧪', count: 8 },
  { id: 'inline-fans', label: 'Inline Tube Fans', slug: 'inline-tube-fans', icon: '🌪️', count: 10 },
  { id: 'oil', label: 'Compressor Oil', slug: 'oil', icon: '🛢️', count: 7 },
  { id: 'reverse-valves', label: 'Reversing Valves', slug: 'reverse-valves', icon: '↔️', count: 6 },
  { id: 'tapes-insulation', label: 'Tapes & Insulation', slug: 'tapes-insulation', icon: '🩹', count: 25 },
  { id: 'temp-controllers', label: 'Temperature Controllers', slug: 'temperature-controllers', icon: '🌡️', count: 12 },
  { id: 'thermostats', label: 'Thermostats', slug: 'thermostats', icon: '🎛️', count: 9 },
  { id: 'union-flare-nuts', label: 'Union & Flare Nuts', slug: 'union-flare-nuts', icon: '🔩', count: 30 },
  { id: 'welding', label: 'Welding Equipment', slug: 'welding-equipment', icon: '🔥', count: 14 },
  { id: 'anti-corrosion', label: 'Anti-Corrosion Cleaning', slug: 'anti-corrosion-cleaning', icon: '🧴', count: 8 },
  { id: 'adhesives-sealants', label: 'Adhesives & Sealants', slug: 'adhesives-sealants', icon: '🔏', count: 11 },
]
