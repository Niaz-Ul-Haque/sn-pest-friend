import { Instrument_Serif, Outfit } from 'next/font/google';

const displayFont = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'optional' });
const bodyFont = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'optional' });

export const fontVariables = `${displayFont.variable} ${bodyFont.variable}`;
