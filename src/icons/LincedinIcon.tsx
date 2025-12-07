import { IconProps } from './iconTypes';

const LincedinIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    className={className}
    {...props}
  >
    <path
      d="M4.48 3.16C4.48 4.37 3.51 5.34 2.3 5.34C1.09 5.34 0.12 4.37 0.12 3.16C0.12 1.95 1.09 0.98 2.3 0.98C3.51 0.98 4.48 1.95 4.48 3.16ZM0.32 19.88H4.28V6.74H0.32V19.88ZM6.71 6.74V19.88H10.67V12.75C10.67 10.63 12.41 9.3 14.05 9.3C15.69 9.3 16.65 10.4 16.65 12.58V19.88H20.62V12.16C20.62 7.87 17.93 5.89 14.81 5.89C12.46 5.89 10.94 7.1 10.39 8.09H10.34V6.74H6.71Z"
      fill="white"
    />
  </svg>
);

export default LincedinIcon;
