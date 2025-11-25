import { IconProps } from './iconTypes';

const InstagramIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    {...props}
  >
    <path
      d="M14.5 0H5.5C2.47 0 0 2.47 0 5.5V14.5C0 17.53 2.47 20 5.5 20H14.5C17.53 20 20 17.53 20 14.5V5.5C20 2.47 17.53 0 14.5 0ZM10 15.38C7.03 15.38 4.62 12.97 4.62 10C4.62 7.03 7.03 4.62 10 4.62C12.97 4.62 15.38 7.03 15.38 10C15.38 12.97 12.97 15.38 10 15.38ZM16 5.2C15.34 5.2 14.8 4.66 14.8 4C14.8 3.34 15.34 2.8 16 2.8C16.66 2.8 17.2 3.34 17.2 4C17.2 4.66 16.66 5.2 16 5.2Z"
      fill="white"
    />
    <path
      d="M10 6.62C8.11 6.62 6.62 8.11 6.62 10C6.62 11.89 8.11 13.38 10 13.38C11.89 13.38 13.38 11.89 13.38 10C13.38 8.11 11.89 6.62 10 6.62Z"
      fill="white"
    />
  </svg>
);

export default InstagramIcon;
