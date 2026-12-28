import { businessRoute } from '@/views/CommercialPages';

const { generateStaticParams, generateMetadata, Page } = businessRoute('en');

export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
