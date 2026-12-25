import type { AreaKey } from '../slugs';
import type { Area } from '../types';
import lasalle from './lasalle';
import verdun from './verdun';
import lachine from './lachine';
import sudOuest from './sud-ouest';
import downtown from './downtown';
import westmount from './westmount';
import plateau from './plateau';
import outremont from './outremont';
import rosemont from './rosemont';
import villeray from './villeray';
import ahuntsic from './ahuntsic';
import cdnNdg from './cdn-ndg';
import saintLaurent from './saint-laurent';
import mercierHochelaga from './mercier-hochelaga';
import saintLeonard from './saint-leonard';
import anjou from './anjou';
import montrealNord from './montreal-nord';
import eastEnd from './east-end';
import westIsland from './west-island';
import laval from './laval';
import southShore from './south-shore';

export const AREAS: Record<AreaKey, Area> = {
  lasalle,
  verdun,
  lachine,
  'sud-ouest': sudOuest,
  downtown,
  westmount,
  plateau,
  outremont,
  rosemont,
  villeray,
  ahuntsic,
  'cdn-ndg': cdnNdg,
  'saint-laurent': saintLaurent,
  'mercier-hochelaga': mercierHochelaga,
  'saint-leonard': saintLeonard,
  anjou,
  'montreal-nord': montrealNord,
  'east-end': eastEnd,
  'west-island': westIsland,
  laval,
  'south-shore': southShore,
};
