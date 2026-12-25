export type Kind = 'crawls' | 'flies' | 'animal';
export type Colour = 'brown' | 'black' | 'grey' | 'white' | 'red' | 'green' | 'patterned';
export type Room = 'kitchen' | 'bathroom' | 'bedroom' | 'living-room' | 'basement' | 'attic' | 'outside';
export type SizeClass = 'small' | 'medium' | 'large';

export interface Traits {
  kinds: Kind[];
  colours: Colour[];
  sizeMm: [smallest: number, largest: number];
  rooms: Room[];
}

export interface Answers {
  kind?: Kind;
  colour?: Colour;
  size?: SizeClass;
  room?: Room;
}

const SIZE_CLASS_MM: Record<SizeClass, [from: number, to: number]> = { small: [0, 3], medium: [3, 10], large: [10, Infinity] };
const YOUNG_CRAWLER_SHARE_OF_ADULT_SIZE = 0.5;

export function matches({ kinds, colours, sizeMm: [smallest, largest], rooms }: Traits, answers: Answers): boolean {
  if (answers.size) {
    const [from, to] = SIZE_CLASS_MM[answers.size];
    const smallestSeen = kinds.includes('crawls') ? smallest * YOUNG_CRAWLER_SHARE_OF_ADULT_SIZE : smallest;
    if (smallestSeen > to || largest < from) return false;
  }
  return (!answers.kind || kinds.includes(answers.kind))
    && (!answers.colour || colours.includes(answers.colour))
    && (!answers.room || rooms.includes(answers.room));
}
