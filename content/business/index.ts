import type { BusinessKey } from '../slugs';
import type { Business } from '../types';
import groceries from './groceries';
import hotels from './hotels';
import monthlyContract from './monthly-contract';
import propertyManagers from './property-managers';
import restaurants from './restaurants';
import warehouses from './warehouses';

export const BUSINESSES: Record<BusinessKey, Business> = {
  restaurants, groceries, warehouses, hotels, 'property-managers': propertyManagers, 'monthly-contract': monthlyContract,
};
