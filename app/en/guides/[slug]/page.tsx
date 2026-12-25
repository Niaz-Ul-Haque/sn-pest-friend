import { guideRoute } from '@/views/GuidePage';

const { generateStaticParams, generateMetadata, Page } = guideRoute('en');

export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
