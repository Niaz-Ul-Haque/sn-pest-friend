import { areaRoute } from '@/views/AreaPage';

const { generateStaticParams, generateMetadata, Page } = areaRoute('en');

export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
