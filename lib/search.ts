const SAME_MEANING = [
  ['price', 'cost'],
  ['prix', 'cout'],
  ['mouse', 'mice'],
  ['fly', 'flies'],
  ['house fl', 'housefly', 'houseflies'],
  ['cluster fl', 'attic fly', 'attic flies'],
  ['cockroach', 'roach'],
  ['bed bug', 'bedbug'],
  ['woodlice', 'woodlouse', 'sow bug', 'pill bug', 'potato bug', 'roly poly'],
  ['booklice', 'booklouse'],
  ['biting midge', 'no see ums'],
  ['coquerelle', 'cafard', 'blatte'],
  ['moustique', 'maringouin'],
  ['perce oreille', 'pince oreille'],
  ['poissons d argent', 'lepisme'],
  ['mouches a fruits', 'drosophile'],
  ['mouches de grenier', 'pollenie'],
];

const simplified = (text: string) => ` ${text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('œ', 'oe').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()}`;
const withoutPlural = (word: string) => word.replace(/(?<=.{3})s$/, '');

export function searchTest(query: string): ((text: string) => boolean) | undefined {
  const words = simplified(query).split(' ').filter(Boolean).map(withoutPlural);
  if (!words.length) return undefined;
  return (text) => {
    const own = simplified(text);
    const otherNames = SAME_MEANING.filter((names) => names.some((name) => own.includes(` ${name}`))).flat();
    const searched = [own, ...otherNames].join(' ');
    return words.every((word) => searched.includes(` ${word}`));
  };
}
