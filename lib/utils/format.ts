export const capitalize = (str: string) => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const formatPokemonId = (id: number): string => {
  return `#${String(id).padStart(3, '0')}`;
};

export const getEnglishFlavorText = (
  flavorTextEntries: { flavor_text: string; language: { name: string } }[]
): string => {
  const entry = flavorTextEntries.find((ft) => ft.language.name === 'en');
  return entry ? entry.flavor_text.replace(/[\n\f]/g, ' ') : 'No description available.';
};

export const getGenerationNumber = (url: string): number => {
  const parts = url.split('/').filter(Boolean);
  return parseInt(parts[parts.length - 1], 10);
};
