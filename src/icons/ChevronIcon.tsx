import { IconProps } from './iconTypes';

const ChevronIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    {...props}
  >
    <path
      d="M7 4L13 10L7 16"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ChevronIcon;
