import { businessRoute } from '@/views/CommercialPages';

const { generateStaticParams, generateMetadata, Page } = businessRoute('fr');

export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
