import { guideRoute } from '@/views/GuidePage';

const { generateStaticParams, generateMetadata, Page } = guideRoute('fr');

export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
