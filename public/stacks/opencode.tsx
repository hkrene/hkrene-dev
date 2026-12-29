import { SVGProps } from "react";

interface BrandOpencodeProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

const BrandOpencode = ({ size = 24, ...props }: BrandOpencodeProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 240 300"
    fill="none"
    {...props}
  >
    <g fill="currentColor">
      <path opacity="0.45" d="M180 240H60V120H180V240Z" />
      <path
        fillRule="evenodd"
        d="M180 60H60V240H180V60ZM240 300H0V0H240V300Z"
      />
    </g>
  </svg>
);

export default BrandOpencode;
