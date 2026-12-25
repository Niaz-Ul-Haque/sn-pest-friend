import { pestRoute } from '@/views/PestPage';

const { generateStaticParams, generateMetadata, Page } = pestRoute('en');

export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
