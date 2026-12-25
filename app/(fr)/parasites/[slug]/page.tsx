import { pestRoute } from '@/views/PestPage';

const { generateStaticParams, generateMetadata, Page } = pestRoute('fr');

export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
