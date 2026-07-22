import type { SVGAttributes } from 'react';

export type LogoProps = SVGAttributes<SVGSVGElement>;

export const BrandingLogo = ({ ...props }: LogoProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 160" {...props}>
      {/* Signature mark */}
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 104 C 40 60, 62 60, 66 88 C 68 104, 52 116, 46 100 C 40 84, 66 68, 96 76 C 118 82, 118 96, 118 96"
      />
      <text
        x="146"
        y="104"
        fill="currentColor"
        fontFamily="'Geist', 'Noto Sans JP', system-ui, -apple-system, sans-serif"
        fontSize="88"
        fontWeight="600"
        letterSpacing="-2"
      >
        clear sign
      </text>
    </svg>
  );
};
