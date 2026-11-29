import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const SYMBOLS_PRIMARY = [
  { text: '{ }', position: 'top-[14%] left-[42%]', size: 'text-2xl sm:text-3xl', opacity: 'opacity-[0.38]', tone: 'text-[#60A5FA]', hideOnMobile: false },
  { text: '< />', position: 'top-[52%] right-[6%]', size: 'text-2xl sm:text-3xl', opacity: 'opacity-[0.4]', tone: 'text-[#60A5FA]', hideOnMobile: false },
  { text: '=>', position: 'top-[76%] left-[36%]', size: 'text-xl sm:text-2xl', opacity: 'opacity-[0.36]', tone: 'text-[#60A5FA]', hideOnMobile: true },
  { text: '0', position: 'top-[10%] left-[24%]', size: 'text-lg sm:text-xl', opacity: 'opacity-[0.34]', tone: 'text-[#B9C8DD]', hideOnMobile: false },
  { text: '1', position: 'bottom-[18%] right-[32%]', size: 'text-lg sm:text-xl', opacity: 'opacity-[0.35]', tone: 'text-[#B9C8DD]', hideOnMobile: true },
];

const SYMBOLS_DIAGONAL = [
  { text: '[ ]', position: 'bottom-[38%] left-[5%]', size: 'text-xl sm:text-2xl', opacity: 'opacity-[0.35]', tone: 'text-[#60A5FA]', hideOnMobile: true },
  { text: '( )', position: 'top-[30%] right-[24%]', size: 'text-xl sm:text-2xl', opacity: 'opacity-[0.34]', tone: 'text-[#C2748A]', hideOnMobile: true },
  { text: '&&', position: 'top-[68%] right-[18%]', size: 'text-lg sm:text-xl', opacity: 'opacity-[0.34]', tone: 'text-[#60A5FA]', hideOnMobile: true },
  { text: ';', position: 'top-[42%] left-[12%]', size: 'text-2xl sm:text-3xl', opacity: 'opacity-[0.34]', tone: 'text-[#C2748A]', hideOnMobile: false },
];

const CODE_SNIPPETS = [
  { text: 'const developer = "Dhananjay";', position: 'top-[8%] left-[3%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.3]', tone: 'text-[#D3D4DC]', hideOnMobile: false },
  { text: 'import React from "react";', position: 'top-[16%] right-[4%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.28]', tone: 'text-[#D3D4DC]', hideOnMobile: true },
  { text: 'function buildFuture()', position: 'top-[48%] left-[3%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.29]', tone: 'text-[#D3D4DC]', hideOnMobile: true },
  { text: 'console.log("Hello World");', position: 'bottom-[24%] right-[4%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.3]', tone: 'text-[#D3D4DC]', hideOnMobile: false },
  { text: 'git commit -m "Building my future";', position: 'bottom-[8%] left-[5%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.27]', tone: 'text-[#D3D4DC]', hideOnMobile: true },
  { text: 'public static void main(String[] args)', position: 'top-[86%] right-[8%]', size: 'text-xs', opacity: 'opacity-[0.27]', tone: 'text-[#D3D4DC]', hideOnMobile: true },
];

const MATH_FORMULAS = [
  { text: 'E = mc²', position: 'top-[24%] left-[14%]', size: 'text-sm sm:text-base', opacity: 'opacity-[0.34]', tone: 'text-[#8FB9F5]', hideOnMobile: false },
  { text: 'π = 3.14159', position: 'bottom-[34%] right-[16%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.3]', tone: 'text-[#8FB9F5]', hideOnMobile: true },
  { text: 'a² + b² = c²', position: 'top-[38%] right-[10%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.29]', tone: 'text-[#8FB9F5]', hideOnMobile: true },
  { text: '∑(n)', position: 'top-[62%] left-[12%]', size: 'text-base sm:text-lg', opacity: 'opacity-[0.34]', tone: 'text-[#8FB9F5]', hideOnMobile: false },
  { text: '∫ f(x) dx', position: 'bottom-[14%] right-[24%]', size: 'text-sm sm:text-base', opacity: 'opacity-[0.31]', tone: 'text-[#8FB9F5]', hideOnMobile: true },
  { text: 'O(n log n)', position: 'top-[20%] right-[36%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.28]', tone: 'text-[#8FB9F5]', hideOnMobile: true },
  { text: 'f(x) = ax² + bx + c', position: 'bottom-[44%] left-[26%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.29]', tone: 'text-[#8FB9F5]', hideOnMobile: true },
];

const SYSTEM_DESIGN = [
  { text: 'Client → API Gateway → Server', position: 'top-[34%] left-[22%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.31]', tone: 'text-[#C2748A]', hideOnMobile: true },
  { text: 'Load Balancer', position: 'top-[58%] right-[28%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.31]', tone: 'text-[#C2748A]', hideOnMobile: true },
  { text: 'Database', position: 'bottom-[26%] left-[22%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.3]', tone: 'text-[#C2748A]', hideOnMobile: false },
  { text: 'Cache', position: 'top-[26%] right-[4%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.29]', tone: 'text-[#C2748A]', hideOnMobile: true },
  { text: 'Microservices', position: 'bottom-[12%] right-[42%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.29]', tone: 'text-[#C2748A]', hideOnMobile: true },
  { text: 'Request → Response', position: 'top-[72%] left-[4%]', size: 'text-xs sm:text-sm', opacity: 'opacity-[0.3]', tone: 'text-[#C2748A]', hideOnMobile: true },
];

function ParallaxLayer({ items, motionStyle, reduceMotion }) {
  return (
    <motion.div
      style={reduceMotion ? undefined : motionStyle}
      className="pointer-events-none absolute inset-0 bg-transparent"
    >
      {items.map((item) => (
        <span
          key={item.text}
          className={`pointer-events-none absolute whitespace-nowrap bg-transparent p-0 font-mono shadow-none ${item.position} ${item.size} ${item.opacity} ${item.tone} ${
            item.hideOnMobile ? 'hidden md:block' : 'block'
          }`}
        >
          {item.text}
        </span>
      ))}
    </motion.div>
  );
}

/**
 * Scroll-linked technical atmosphere: code, symbols, math, and system design
 * labels remain directly on the background with no individual tile treatment.
 */
export function TechBackground() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const symbolsPrimaryY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const symbolsDiagX = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const symbolsDiagY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const symbolsDiagRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const codeY = useTransform(scrollYProgress, [0, 1], [0, -125]);
  const mathY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const mathRotate = useTransform(scrollYProgress, [0, 1], [0, -3]);
  const sysX = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const sysY = useTransform(scrollYProgress, [0, 1], [0, 85]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden bg-transparent select-none"
    >
      <ParallaxLayer items={SYMBOLS_PRIMARY} motionStyle={{ y: symbolsPrimaryY }} reduceMotion={reduceMotion} />
      <ParallaxLayer
        items={SYMBOLS_DIAGONAL}
        motionStyle={{ x: symbolsDiagX, y: symbolsDiagY, rotate: symbolsDiagRotate }}
        reduceMotion={reduceMotion}
      />
      <ParallaxLayer items={CODE_SNIPPETS} motionStyle={{ y: codeY }} reduceMotion={reduceMotion} />
      <ParallaxLayer items={MATH_FORMULAS} motionStyle={{ y: mathY, rotate: mathRotate }} reduceMotion={reduceMotion} />
      <ParallaxLayer items={SYSTEM_DESIGN} motionStyle={{ x: sysX, y: sysY }} reduceMotion={reduceMotion} />
    </div>
  );
}
