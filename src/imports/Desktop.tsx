import imgPattern2 from "figma:asset/e943fd303c0291fd9475f87f73eb8662aae4ab65.png";
import imgStars1 from "figma:asset/96e45ae1ba60f13f2644063a88546318f60a3bfb.png";
import { imgPattern1 } from "./svg-wg4xh";

function MaskGroup() {
  return (
    <div className="absolute contents left-0 top-[108.8px]" data-name="Mask group">
      <div className="absolute h-[1155.2px] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[1920px_1155.2px] rounded-[32px] top-[108.8px] translate-x-[-50%] w-[1920px]" data-name="pattern 1" style={{ maskImage: `url('${imgPattern1}')` }}>
        <div className="absolute inset-0 opacity-35 overflow-hidden pointer-events-none rounded-[32px]">
          <img alt="" className="absolute h-[126.85%] left-[-2.29%] max-w-none top-[-2.12%] w-[104.77%]" src={imgPattern2} />
        </div>
      </div>
      <div className="absolute left-[758.4px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-758.4px_-561.6px] mask-size-[1920px_1155.2px] size-[1504px] top-[670.4px]" style={{ maskImage: `url('${imgPattern1}')` }}>
        <div className="absolute inset-[-45.11%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2860.8 2860.8">
            <g filter="url(#filter0_f_1_89)" id="Ellipse 1">
              <circle cx="1430.4" cy="1430.4" fill="var(--fill-0, #410172)" r="752" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="2860.8" id="filter0_f_1_89" width="2860.8" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_1_89" stdDeviation="339.2" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[1251.2px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_96px] mask-size-[1920px_1155.2px] rounded-[32px] top-[12.8px] w-[1920px]" style={{ backgroundImage: "linear-gradient(132.542deg, rgb(0, 0, 0) 11.686%, rgba(0, 0, 0, 0.26) 80.158%)", maskImage: `url('${imgPattern1}')` }} />
      <div className="absolute h-[1251.2px] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_96px] mask-size-[1920px_1155.2px] opacity-60 top-[12.8px] translate-x-[-50%] w-[1920px]" data-name="stars 1" style={{ maskImage: `url('${imgPattern1}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgStars1} />
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-0 top-[108.8px]">
      <div className="absolute h-[1155.2px] left-0 top-[108.8px] w-[1920px]" />
      <MaskGroup />
    </div>
  );
}

function Hero() {
  return (
    <div className="absolute contents left-0 top-[108.8px]" data-name="Hero">
      <Group />
    </div>
  );
}

export default function Desktop() {
  return (
    <div className="bg-[#020103] relative size-full" data-name="Desktop">
      <Hero />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[134.4px] left-[91px] not-italic text-[300px] text-white top-[299px] tracking-[-15.18px] whitespace-pre">AIxC</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[134.4px] left-[91px] not-italic text-[300px] text-white top-[618px] tracking-[-15.18px] whitespace-pre">Foundation</p>
      <div className="absolute bg-[#020103] blur-[75px] h-[582px] left-1/2 top-[1032px] translate-x-[-50%] w-[1920px]" />
    </div>
  );
}