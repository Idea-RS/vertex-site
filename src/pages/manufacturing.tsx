// Manufacturing (/manufacturing/): docs/copy.md, "Manufacturing".
import { mount } from '@/site/Shell';
import { PageHero } from '@/sections/Hero';
import { Jobs } from '@/sections/Jobs';
import { Teams } from '@/sections/Teams';
import { SystemsGrid } from '@/sections/Systems';
import { Proof } from '@/sections/Proof';
import { FAQ } from '@/sections/FAQ';
import { DarkClosing } from '@/sections/Closing';
import { HEROES } from '@/content/sections';

mount('manufacturing', <>
  <PageHero eyebrow="Manufacturing" lines={HEROES.manufacturing.lines} sub={HEROES.manufacturing.sub} book wide="max-w-[14ch]"
    art={{ src: '/art/forging.webp', alt: 'John Ferguson Weir, Forging the Shaft, 1874 to 1877: workers turning a glowing shaft in a dark forge', position: '50% 50%', mask: '/art/mask-tb3.png' }} />
  <Jobs index="01" all id="jobs" />
  <Teams index="02" />
  <SystemsGrid index="03" />
  <Proof index="04" />
  <FAQ index="05" items={[1, 2, 4, 8]} />
  <DarkClosing team />
</>);
