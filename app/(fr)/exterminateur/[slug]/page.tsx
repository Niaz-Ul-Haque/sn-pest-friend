import { areaRoute } from '@/views/AreaPage';

const { generateStaticParams, generateMetadata, Page } = areaRoute('fr');

export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
