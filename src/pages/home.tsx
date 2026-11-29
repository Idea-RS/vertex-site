// Home (/): docs/copy.md, "Home".
import { mount } from '@/site/Shell';
import { HomeHero } from '@/sections/Hero';
import { SystemsStrip } from '@/sections/Systems';
import { Meet, Problem } from '@/sections/Story';
import { HowItWorks } from '@/sections/HowItWorks';
import { Jobs } from '@/sections/Jobs';
import { Brain } from '@/sections/Brain';
import { SecurityShort } from '@/sections/Security';
import { Proof } from '@/sections/Proof';
import { Hand } from '@/sections/Closing';

mount('home', <>
  <HomeHero />
  <SystemsStrip />
  <Problem />
  <Meet />
  <HowItWorks index="03" id="how-it-works" />
  <Jobs index="04" />
  <Brain index="05" />
  <SecurityShort index="06" />
  <Proof index="07" />
  <Hand />
</>);
