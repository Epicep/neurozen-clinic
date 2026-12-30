import { socialImage } from '@/components/StructuredData';
import type { Metadata } from 'next';
import ContentPage from '@/components/ContentPage';
import content from '@/content/macular-degeneration-glaucoma';

export const metadata: Metadata = {
  title: 'טיפול משלים בניוון מקולרי ובגלאוקומה בתל אביב',
  description: 'מה ההבדל בין ניוון מקולרי יבש ורטוב לגלאוקומה? עילאי פארן מסביר איך משלבים נוירופונקטורה עם המעקב אצל רופא העיניים ומה כדאי להביא לפגישה בקליניקה בתל אביב.',
  alternates: { canonical: '/macular-degeneration-glaucoma/' },
  openGraph: {
    images: [socialImage],
    title: 'טיפול משלים בניוון מקולרי ובגלאוקומה בתל אביב',
    description: 'מה ההבדל בין ניוון מקולרי יבש ורטוב לגלאוקומה? עילאי פארן מסביר איך משלבים נוירופונקטורה עם המעקב אצל רופא העיניים ומה כדאי להביא לפגישה בקליניקה בתל אביב.',
    type: 'website',
    locale: 'he_IL',
    url: '/macular-degeneration-glaucoma/',
  },
};

export default function Page() {
  return <ContentPage content={content} canonicalPath="/macular-degeneration-glaucoma/" sectionIds={["vision", "amd", "glaucoma", "treatment", "research", "faq", "contact"]} />;
}
