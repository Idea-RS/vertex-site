// Aceternity UI: Container Scroll Animation (ui.aceternity.com/components/container-scroll-animation)
// Adapted for Vertex: paper bezel instead of grey plastic, softer shadow, reduced-motion support.
import React, { useRef } from 'react';
import { useScroll, useTransform, motion, MotionValue, useReducedMotion } from 'motion/react';

export const ContainerScroll = ({ titleComponent, children }: { titleComponent: string | React.ReactNode; children: React.ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Vertex: finish straightening when the card reaches the middle of the screen, not when it leaves
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'center center'] });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const scaleDimensions = () => (isMobile ? [0.9, 1] : [1.05, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : scaleDimensions());
  // W04: reduced motion shows the final state (the header lifted clear of the card), not the starting one
  const translate = useTransform(scrollYProgress, [0, 1], reduce ? [-100, -100] : [0, -100]);

  return (
    <div className="relative flex h-[54rem] items-center justify-center p-2 md:h-[76rem] md:p-20" ref={containerRef}>
      <div className="relative w-full py-10 md:py-32" style={{ perspective: '1000px' }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>{children}</Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }: { translate: MotionValue<number>; titleComponent: React.ReactNode }) => (
  <motion.div style={{ translateY: translate }} className="mx-auto max-w-5xl text-center">{titleComponent}</motion.div>
);

export const Card = ({ rotate, scale, children }: { rotate: MotionValue<number>; scale: MotionValue<number>; translate: MotionValue<number>; children: React.ReactNode }) => (
  <motion.div
    style={{
      rotateX: rotate,
      scale,
      boxShadow: '0 0 #0000002e, 0 9px 20px #00000026, 0 37px 37px #00000021, 0 84px 50px #00000014, 0 149px 60px #00000008',
    }}
    className="mx-auto -mt-12 w-full max-w-5xl rounded-[18px] border border-[var(--line)] bg-[#dcd6cc] p-2 md:rounded-[26px] md:p-4"
  >
    <div className="size-full overflow-hidden rounded-[12px] md:rounded-[16px]">{children}</div>
  </motion.div>
);
