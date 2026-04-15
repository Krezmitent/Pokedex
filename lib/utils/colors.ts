export const POKEMON_TYPE_COLORS: Record<string, { bg: string; text: string; shadow: string }> = {
  normal: { bg: 'bg-[#A8A77A]', text: 'text-white', shadow: 'shadow-[#A8A77A]' },
  fire: { bg: 'bg-[#EE8130]', text: 'text-white', shadow: 'shadow-[#EE8130]' },
  water: { bg: 'bg-[#6390F0]', text: 'text-white', shadow: 'shadow-[#6390F0]' },
  electric: { bg: 'bg-[#F7D02C]', text: 'text-gray-900', shadow: 'shadow-[#F7D02C]' },
  grass: { bg: 'bg-[#7AC74C]', text: 'text-white', shadow: 'shadow-[#7AC74C]' },
  ice: { bg: 'bg-[#96D9D6]', text: 'text-gray-900', shadow: 'shadow-[#96D9D6]' },
  fighting: { bg: 'bg-[#C22E28]', text: 'text-white', shadow: 'shadow-[#C22E28]' },
  poison: { bg: 'bg-[#A33EA1]', text: 'text-white', shadow: 'shadow-[#A33EA1]' },
  ground: { bg: 'bg-[#E2BF65]', text: 'text-gray-900', shadow: 'shadow-[#E2BF65]' },
  flying: { bg: 'bg-[#A98FF3]', text: 'text-gray-900', shadow: 'shadow-[#A98FF3]' },
  psychic: { bg: 'bg-[#F95587]', text: 'text-white', shadow: 'shadow-[#F95587]' },
  bug: { bg: 'bg-[#A6B91A]', text: 'text-white', shadow: 'shadow-[#A6B91A]' },
  rock: { bg: 'bg-[#B6A136]', text: 'text-white', shadow: 'shadow-[#B6A136]' },
  ghost: { bg: 'bg-[#735797]', text: 'text-white', shadow: 'shadow-[#735797]' },
  dragon: { bg: 'bg-[#6F35FC]', text: 'text-white', shadow: 'shadow-[#6F35FC]' },
  dark: { bg: 'bg-[#705746]', text: 'text-white', shadow: 'shadow-[#705746]' },
  steel: { bg: 'bg-[#B7B7CE]', text: 'text-gray-900', shadow: 'shadow-[#B7B7CE]' },
  fairy: { bg: 'bg-[#D685AD]', text: 'text-gray-900', shadow: 'shadow-[#D685AD]' },
};

export const getPokemonGradient = (primaryType: string): string => {
  const gradients: Record<string, string> = {
    normal: 'from-[#A8A77A] to-[#C6C6A7]',
    fire: 'from-[#EE8130] to-[#F5AC78]',
    water: 'from-[#6390F0] to-[#9DB7F5]',
    electric: 'from-[#F7D02C] to-[#FAE078]',
    grass: 'from-[#7AC74C] to-[#A7DB8D]',
    ice: 'from-[#96D9D6] to-[#BCE6E6]',
    fighting: 'from-[#C22E28] to-[#D67873]',
    poison: 'from-[#A33EA1] to-[#C183C1]',
    ground: 'from-[#E2BF65] to-[#EBD69D]',
    flying: 'from-[#A98FF3] to-[#C6B7F5]',
    psychic: 'from-[#F95587] to-[#FA92B2]',
    bug: 'from-[#A6B91A] to-[#C6D16E]',
    rock: 'from-[#B6A136] to-[#D1C17D]',
    ghost: 'from-[#735797] to-[#A292BC]',
    dragon: 'from-[#6F35FC] to-[#A27DFA]',
    dark: 'from-[#705746] to-[#A29288]',
    steel: 'from-[#B7B7CE] to-[#D1D1E0]',
    fairy: 'from-[#D685AD] to-[#F4BDC9]',
  };
  return gradients[primaryType] || gradients.normal;
};
