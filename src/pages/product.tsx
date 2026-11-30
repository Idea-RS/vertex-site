// Product (/product/): docs/copy.md, "Product". How it works has no band of its own here: it sits over the foot of the
// hero's Proun (never two paintings in a row).
import { mount } from '@/site/Shell';
import { PageHero } from '@/sections/Hero';
import { HowItWorks } from '@/sections/HowItWorks';
import { Ask } from '@/sections/Ask';
import { Build } from '@/sections/Build';
import { Brain } from '@/sections/Brain';
import { SystemsGrid } from '@/sections/Systems';
import { FAQ } from '@/sections/FAQ';
import { DarkClosing } from '@/sections/Closing';
import { HEROES } from '@/content/sections';

mount('product', <>
  <PageHero eyebrow="Product" lines={HEROES.product.lines} narrowLines={HEROES.product.narrowLines} narrowBelow={768} sub={HEROES.product.sub} book wide="max-w-[17ch] md:max-w-none"
    art={{ src: '/art/proun.webp', alt: 'El Lissitzky, Proun, 1924: grey and black planes and an orange arc floating on paper', position: '50% 50%' }} />
  <HowItWorks index="01" id="how-it-works" art={null} />
  <Ask index="02" />
  <Build index="03" />
  <Brain index="04" full id="company-brain" />
  <SystemsGrid index="05" id="systems" />
  <FAQ index="06" items={[2, 6, 7, 1]} />
  <DarkClosing />
</>);
