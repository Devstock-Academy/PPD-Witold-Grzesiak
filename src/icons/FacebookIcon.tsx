import { IconProps } from './iconTypes';

const FacebookIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    {...props}
  >
    <path
      d="M20 10C20 4.48 15.52 0 10 0C4.48 0 0 4.48 0 10C0 14.99 3.66 19.13 8.44 19.88V12.89H5.9V10H8.44V7.8C8.44 5.29 9.93 3.91 12.22 3.91C13.31 3.91 14.45 4.1 14.45 4.1V6.56H13.19C11.95 6.56 11.56 7.32 11.56 8.1V10H14.33L13.89 12.89H11.56V19.88C16.34 19.13 20 14.99 20 10Z"
      fill="white"
    />
  </svg>
);

export default FacebookIcon;
