import type { SVGAttributes } from 'react';

export type LogoProps = SVGAttributes<SVGSVGElement>;

export const BrandingLogoIcon = ({ ...props }: LogoProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 84" {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="72" height="72" rx="18" strokeWidth="5" />
        {/* Signature stroke */}
        <path
          strokeWidth="6"
          d="M22 52 C 30 34, 41 34, 43 48 C 44 56, 36 62, 33 54 C 30 46, 43 38, 57 42 C 62 43.5, 62 48, 62 48"
        />
      </g>
    </svg>
  );
};
