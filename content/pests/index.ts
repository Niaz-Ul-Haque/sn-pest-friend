import type { PestKey } from '../slugs';
import type { Pest } from '../types';
import bedBugs from './bed-bugs';
import rats from './rats';
import mice from './mice';
import cockroaches from './cockroaches';
import ants from './ants';
import carpenterAnts from './carpenter-ants';
import wasps from './wasps';
import hornets from './hornets';
import spiders from './spiders';
import fleas from './fleas';
import ticks from './ticks';
import mosquitoes from './mosquitoes';
import silverfish from './silverfish';
import centipedes from './centipedes';
import earwigs from './earwigs';
import woodlice from './woodlice';
import booklice from './booklice';
import carpetBeetles from './carpet-beetles';
import pantryMoths from './pantry-moths';
import clothesMoths from './clothes-moths';
import fruitFlies from './fruit-flies';
import drainFlies from './drain-flies';
import houseFlies from './house-flies';
import boxelderBugs from './boxelder-bugs';
import termites from './termites';
import fieldMice from './field-mice';
import pharaohAnts from './pharaoh-ants';
import pavementAnts from './pavement-ants';
import weevils from './weevils';
import flourBeetles from './flour-beetles';
import larderBeetles from './larder-beetles';
import powderpostBeetles from './powderpost-beetles';
import millipedes from './millipedes';
import springtails from './springtails';
import crickets from './crickets';
import groundBeetles from './ground-beetles';
import clusterFlies from './cluster-flies';
import fungusGnats from './fungus-gnats';
import phoridFlies from './phorid-flies';
import ladybugs from './ladybugs';
import stinkBugs from './stink-bugs';
import cloverMites from './clover-mites';
import birdMites from './bird-mites';
import odorousHouseAnts from './odorous-house-ants';
import bitingMidges from './biting-midges';
import pantryBeetles from './pantry-beetles';
import mealworms from './mealworms';
import longhornBeetles from './longhorn-beetles';
import coniferSeedBugs from './conifer-seed-bugs';

export const PESTS: Record<PestKey, Pest> = {
  'bed-bugs': bedBugs,
  rats,
  mice,
  cockroaches,
  ants,
  'carpenter-ants': carpenterAnts,
  wasps,
  hornets,
  spiders,
  fleas,
  ticks,
  mosquitoes,
  silverfish,
  centipedes,
  earwigs,
  woodlice,
  booklice,
  'carpet-beetles': carpetBeetles,
  'pantry-moths': pantryMoths,
  'clothes-moths': clothesMoths,
  'fruit-flies': fruitFlies,
  'drain-flies': drainFlies,
  'house-flies': houseFlies,
  'boxelder-bugs': boxelderBugs,
  termites,
  'field-mice': fieldMice,
  'pharaoh-ants': pharaohAnts,
  'pavement-ants': pavementAnts,
  weevils,
  'flour-beetles': flourBeetles,
  'larder-beetles': larderBeetles,
  'powderpost-beetles': powderpostBeetles,
  millipedes,
  springtails,
  crickets,
  'ground-beetles': groundBeetles,
  'cluster-flies': clusterFlies,
  'fungus-gnats': fungusGnats,
  'phorid-flies': phoridFlies,
  ladybugs,
  'stink-bugs': stinkBugs,
  'clover-mites': cloverMites,
  'bird-mites': birdMites,
  'odorous-house-ants': odorousHouseAnts,
  'biting-midges': bitingMidges,
  'pantry-beetles': pantryBeetles,
  mealworms,
  'longhorn-beetles': longhornBeetles,
  'conifer-seed-bugs': coniferSeedBugs,
};
