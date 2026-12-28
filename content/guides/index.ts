import type { GuideKey, PestKey } from '../slugs';
import type { Guide } from '../types';
import getRidOfRats from './get-rid-of-rats';
import keepRatsAway from './keep-rats-away';
import reportRats from './report-rats';
import getRidOfMice from './get-rid-of-mice';
import mouseOrRatDroppings from './mouse-or-rat-droppings';
import bedBugBites from './bed-bug-bites';
import getRidOfBedBugs from './get-rid-of-bed-bugs';
import bedBugEggs from './bed-bug-eggs';
import prepareBedBugTreatment from './prepare-bed-bug-treatment';
import whoPaysExterminator from './who-pays-exterminator';
import chooseExterminator from './choose-exterminator';
import getRidOfCockroaches from './get-rid-of-cockroaches';
import identifyCockroaches from './identify-cockroaches';
import getRidOfAnts from './get-rid-of-ants';
import waspNest from './wasp-nest';
import getRidOfFruitFlies from './get-rid-of-fruit-flies';
import pestCalendar from './pest-calendar';
import movingDay from './moving-day';
import tinyAnts from './tiny-ants';
import flyingAnts from './flying-ants';
import getRidOfCarpenterAnts from './get-rid-of-carpenter-ants';
import boraxForAnts from './borax-for-ants';
import diatomaceousEarth from './diatomaceous-earth';
import bedBugLookAlikes from './bed-bug-look-alikes';
import identifyBugBites from './identify-bug-bites';
import smallBugs from './small-bugs';
import bugsInFood from './bugs-in-food';
import winterInsects from './winter-insects';
import bedBugHeatTreatment from './bed-bug-heat-treatment';
import cockroachEggs from './cockroach-eggs';
import waspOrBee from './wasp-or-bee';
import spidersInQuebec from './spiders-in-quebec';
import ratOrMouse from './rat-or-mouse';
import ratBurrows from './rat-burrows';
import rodentPoison from './rodent-poison';
import mouseTraps from './mouse-traps';
import sealOutMice from './seal-out-mice';
import miceInWalls from './mice-in-walls';
import rodentRepellents from './rodent-repellents';
import hantavirus from './hantavirus';
import getRidOfFleas from './get-rid-of-fleas';
import removeTick from './remove-tick';
import getRidOfSilverfish from './get-rid-of-silverfish';
import getRidOfPantryMoths from './get-rid-of-pantry-moths';
import getRidOfClothesMoths from './get-rid-of-clothes-moths';
import smallFlies from './small-flies';
import bigFlies from './big-flies';
import ratInToilet from './rat-in-toilet';
import deadMouseSmell from './dead-mouse-smell';
import miceInCar from './mice-in-car';
import bedBugsInCouch from './bed-bugs-in-couch';
import hotelBedBugs from './hotel-bed-bugs';
import bedBugsAfterTreatment from './bed-bugs-after-treatment';
import afterTreatment from './after-treatment';
import pestsFromNeighbours from './pests-from-neighbours';
import groundWaspNest from './ground-wasp-nest';
import redAnts from './red-ants';
import holesInWood from './holes-in-wood';
import wormsInHouse from './worms-in-house';
import compostBinMaggots from './compost-bin-maggots';
import japaneseBeetles from './japanese-beetles';
import squirrelsInAttic from './squirrels-in-attic';
import skunkUnderShed from './skunk-under-shed';
import raccoons from './raccoons';
import batInHouse from './bat-in-house';
import pigeonsOnBalcony from './pigeons-on-balcony';
import restaurantPests from './restaurant-pests';
import condoPests from './condo-pests';
import buyingHousePests from './buying-house-pests';
import ratsInNumbers from './rats-in-numbers';
import houseOrDeerMouse from './house-or-deer-mouse';
import noisesInWalls from './noises-in-walls';
import miceInAttic from './mice-in-attic';
import miceInBasement from './mice-in-basement';
import bedBugProducts from './bed-bug-products';
import bedBugCovers from './bed-bug-covers';
import bedBugsAirbnb from './bed-bugs-airbnb';
import bedBugsTransit from './bed-bugs-transit';
import bedBugsInNumbers from './bed-bugs-in-numbers';
import landlordPests from './landlord-pests';
import insurance from './insurance';
import helpToPay from './help-to-pay';
import bugBombs from './bug-bombs';
import prepareCockroachTreatment from './prepare-cockroach-treatment';
import cockroachesAfterTreatment from './cockroaches-after-treatment';
import cockroachesInAppliances from './cockroaches-in-appliances';
import bedBugsOlderParent from './bed-bugs-older-parent';
import scabiesOrBedBugs from './scabies-or-bed-bugs';
import bitesOnDarkSkin from './bites-on-dark-skin';
import cockroachAllergies from './cockroach-allergies';
import bugsInBasement from './bugs-in-basement';
import bugsInBathroom from './bugs-in-bathroom';
import bugsInKitchen from './bugs-in-kitchen';
import bugsByColour from './bugs-by-colour';
import buzzingInWall from './buzzing-in-wall';
import waspInWinter from './wasp-in-winter';
import tickLookAlikes from './tick-look-alikes';
import christmasTreeBugs from './christmas-tree-bugs';
import howUrgent from './how-urgent';
import pestControlWords from './pest-control-words';
import pesticideRules from './pesticide-rules';
import daycarePests from './daycare-pests';
import commercialContract from './commercial-contract';
import pestLog from './pest-log';
import groceryPests from './grocery-pests';
import warehouseRodents from './warehouse-rodents';
import hotelBedBugPlan from './hotel-bed-bug-plan';
import wholeBuilding from './whole-building';
import pestsAtWork from './pests-at-work';

export const GUIDES: Record<GuideKey, Guide> = {
  'get-rid-of-rats': getRidOfRats,
  'keep-rats-away': keepRatsAway,
  'report-rats': reportRats,
  'get-rid-of-mice': getRidOfMice,
  'mouse-or-rat-droppings': mouseOrRatDroppings,
  'bed-bug-bites': bedBugBites,
  'get-rid-of-bed-bugs': getRidOfBedBugs,
  'bed-bug-eggs': bedBugEggs,
  'prepare-bed-bug-treatment': prepareBedBugTreatment,
  'who-pays-exterminator': whoPaysExterminator,
  'choose-exterminator': chooseExterminator,
  'get-rid-of-cockroaches': getRidOfCockroaches,
  'identify-cockroaches': identifyCockroaches,
  'get-rid-of-ants': getRidOfAnts,
  'wasp-nest': waspNest,
  'get-rid-of-fruit-flies': getRidOfFruitFlies,
  'pest-calendar': pestCalendar,
  'moving-day': movingDay,
  'tiny-ants': tinyAnts,
  'flying-ants': flyingAnts,
  'get-rid-of-carpenter-ants': getRidOfCarpenterAnts,
  'borax-for-ants': boraxForAnts,
  'diatomaceous-earth': diatomaceousEarth,
  'bed-bug-look-alikes': bedBugLookAlikes,
  'identify-bug-bites': identifyBugBites,
  'small-bugs': smallBugs,
  'bugs-in-food': bugsInFood,
  'winter-insects': winterInsects,
  'bed-bug-heat-treatment': bedBugHeatTreatment,
  'cockroach-eggs': cockroachEggs,
  'wasp-or-bee': waspOrBee,
  'spiders-in-quebec': spidersInQuebec,
  'rat-or-mouse': ratOrMouse,
  'rat-burrows': ratBurrows,
  'rodent-poison': rodentPoison,
  'mouse-traps': mouseTraps,
  'seal-out-mice': sealOutMice,
  'mice-in-walls': miceInWalls,
  'rodent-repellents': rodentRepellents,
  hantavirus,
  'get-rid-of-fleas': getRidOfFleas,
  'remove-tick': removeTick,
  'get-rid-of-silverfish': getRidOfSilverfish,
  'get-rid-of-pantry-moths': getRidOfPantryMoths,
  'get-rid-of-clothes-moths': getRidOfClothesMoths,
  'small-flies': smallFlies,
  'big-flies': bigFlies,
  'rat-in-toilet': ratInToilet,
  'dead-mouse-smell': deadMouseSmell,
  'mice-in-car': miceInCar,
  'bed-bugs-in-couch': bedBugsInCouch,
  'hotel-bed-bugs': hotelBedBugs,
  'bed-bugs-after-treatment': bedBugsAfterTreatment,
  'after-treatment': afterTreatment,
  'pests-from-neighbours': pestsFromNeighbours,
  'ground-wasp-nest': groundWaspNest,
  'red-ants': redAnts,
  'holes-in-wood': holesInWood,
  'worms-in-house': wormsInHouse,
  'compost-bin-maggots': compostBinMaggots,
  'japanese-beetles': japaneseBeetles,
  'squirrels-in-attic': squirrelsInAttic,
  'skunk-under-shed': skunkUnderShed,
  raccoons,
  'bat-in-house': batInHouse,
  'pigeons-on-balcony': pigeonsOnBalcony,
  'restaurant-pests': restaurantPests,
  'condo-pests': condoPests,
  'buying-house-pests': buyingHousePests,
  'rats-in-numbers': ratsInNumbers,
  'house-or-deer-mouse': houseOrDeerMouse,
  'noises-in-walls': noisesInWalls,
  'mice-in-attic': miceInAttic,
  'mice-in-basement': miceInBasement,
  'bed-bug-products': bedBugProducts,
  'bed-bug-covers': bedBugCovers,
  'bed-bugs-airbnb': bedBugsAirbnb,
  'bed-bugs-transit': bedBugsTransit,
  'bed-bugs-in-numbers': bedBugsInNumbers,
  'landlord-pests': landlordPests,
  insurance,
  'help-to-pay': helpToPay,
  'bug-bombs': bugBombs,
  'prepare-cockroach-treatment': prepareCockroachTreatment,
  'cockroaches-after-treatment': cockroachesAfterTreatment,
  'cockroaches-in-appliances': cockroachesInAppliances,
  'bed-bugs-older-parent': bedBugsOlderParent,
  'scabies-or-bed-bugs': scabiesOrBedBugs,
  'bites-on-dark-skin': bitesOnDarkSkin,
  'cockroach-allergies': cockroachAllergies,
  'bugs-in-basement': bugsInBasement,
  'bugs-in-bathroom': bugsInBathroom,
  'bugs-in-kitchen': bugsInKitchen,
  'bugs-by-colour': bugsByColour,
  'buzzing-in-wall': buzzingInWall,
  'wasp-in-winter': waspInWinter,
  'tick-look-alikes': tickLookAlikes,
  'christmas-tree-bugs': christmasTreeBugs,
  'how-urgent': howUrgent,
  'pest-control-words': pestControlWords,
  'pesticide-rules': pesticideRules,
  'daycare-pests': daycarePests,
  'commercial-contract': commercialContract,
  'pest-log': pestLog,
  'grocery-pests': groceryPests,
  'warehouse-rodents': warehouseRodents,
  'hotel-bed-bug-plan': hotelBedBugPlan,
  'whole-building': wholeBuilding,
  'pests-at-work': pestsAtWork,
};

export const guidesAbout = (pest: PestKey) => (Object.keys(GUIDES) as GuideKey[]).filter((guide) => GUIDES[guide].photo === pest || GUIDES[guide].related.includes(`pest/${pest}`));
