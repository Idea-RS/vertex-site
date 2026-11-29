// Company (/company/): docs/copy.md, "Company".
import { mount } from '@/site/Shell';
import { PageHero } from '@/sections/Hero';
import { Founders } from '@/sections/Founders';
import { CompanyClosing } from '@/sections/Closing';
import { HEROES } from '@/content/sections';

mount('company', <>
  <PageHero eyebrow="Company" lines={HEROES.company.lines} sub={HEROES.company.sub}
    art={{ src: '/art/ivry.webp', alt: 'Armand Guillaumin, Sunset at Ivry, about 1873: factory smoke across an orange evening sky over the Seine', position: '50% 55%' }} />
  <Founders />
  <CompanyClosing />
</>);
