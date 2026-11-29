// Security (/security/): docs/copy.md, "Security".
import { mount } from '@/site/Shell';
import { PageHero } from '@/sections/Hero';
import { Control, Details } from '@/sections/Security';
import { FAQ } from '@/sections/FAQ';
import { DarkClosing } from '@/sections/Closing';
import { HEROES } from '@/content/sections';

mount('security', <>
  <PageHero eyebrow="Security" lines={HEROES.security.lines} narrowLines={HEROES.security.narrowLines} sub={HEROES.security.sub}
    art={{ src: '/art/klee.webp', alt: 'Paul Klee, Castle and Sun, 1928: a town of coloured squares and triangles under a red sun', position: '50% 40%' }} />
  <Control />
  <Details />
  <FAQ index="03" items={[3, 5, 6, 2]} />
  <DarkClosing />
</>);
