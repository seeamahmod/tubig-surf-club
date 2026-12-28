import { Icon, type IconProps } from "./Icon";

export const RouteIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M6.75,8.25h-2.25c-1.519,0-2.75,1.231-2.75,2.75h0c0,1.519,1.231,2.75,2.75,2.75H15.75" />
    <path d="M6.25,2.75h7.25c1.519,0,2.75,1.231,2.75,2.75h0c0,1.519-1.231,2.75-2.75,2.75h-2.25" />
    <polyline points="13.275 16.225 15.75 13.75 13.275 11.275" />
    <circle cx="3.25" cy="2.75" r=".75" fill="currentColor" stroke="none" />
    <circle cx="9" cy="8.25" r="2.25" />
  </Icon>
);
