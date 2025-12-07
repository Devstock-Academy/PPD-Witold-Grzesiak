import { IconProps } from './iconTypes';

const SmallArrowIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    className={className}
    {...props}
  >
    <path
      d="M4 2L8 6L4 10"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SmallArrowIcon;
