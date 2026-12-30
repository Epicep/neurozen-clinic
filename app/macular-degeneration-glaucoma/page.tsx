import { siteOrigin, socialImage, StructuredData } from '@/components/StructuredData';
import type { Metadata } from 'next';
import ContentPage from '@/components/ContentPage';
import content from '@/content/macular-degeneration-glaucoma';

const path = '/macular-degeneration-glaucoma/';
const title = 'טיפול משלים בניוון מקולרי ובגלאוקומה בתל אביב';
const description = 'מה ההבדל בין ניוון מקולרי יבש לרטוב, ואיך מזהים גלאוקומה בלחץ תקין? עילאי פארן מסביר איך מתנהל טיפול נוירופונקטורה לצד המעקב אצל רופא העיניים.';

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, images: [socialImage], type: 'website', locale: 'he_IL', url: path },
};

export default function Page() {
  return <>
    <StructuredData data={{
      '@type': 'MedicalWebPage',
      '@id': siteOrigin + path + '#page',
      url: siteOrigin + path,
      name: title, description, inLanguage: 'he-IL',
      publisher: { '@id': siteOrigin + '/#clinic' },
      mainEntity: { '@type': 'Service', name: 'נוירופונקטורה כטיפול משלים בניוון מקולרי ובגלאוקומה', provider: { '@id': siteOrigin + '/#clinic' }, areaServed: 'תל אביב' },
      about: [
        { '@type': 'MedicalCondition', name: 'ניוון מקולרי תלוי גיל', alternateName: 'AMD' },
        { '@type': 'MedicalCondition', name: 'גלאוקומה' },
      ],
      citation: Array.from(content.matchAll(/\]\((https:\/\/(?:www\.nei\.nih\.gov|pubmed\.ncbi\.nlm\.nih\.gov)\/[^)]+)\)/g), match => match[1]),
    }} />
    <ContentPage content={content} canonicalPath={path} sectionIds={['vision', 'amd', 'glaucoma', 'treatment', 'research', 'faq', 'contact']} />
  </>;
}
