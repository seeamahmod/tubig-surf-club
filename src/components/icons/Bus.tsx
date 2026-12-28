import { Icon, type IconProps } from "./Icon";

export const BusIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="5.5" cy="11" r="1" fill="currentColor" stroke="none" />
    <circle cx="12.5" cy="11" r="1" fill="currentColor" stroke="none" />
    <path d="M15.75 7.25H17M1 7.25H2.25M2.25 8.25H15.75" />
    <path d="M12.75 13.75V14.75C12.75 15.3023 13.1977 15.75 13.75 15.75H14.75C15.3023 15.75 15.75 15.3023 15.75 14.75V4.25C15.75 3.1454 14.8546 2.25 13.75 2.25H4.25C3.1454 2.25 2.25 3.1454 2.25 4.25V14.75C2.25 15.3023 2.6977 15.75 3.25 15.75H4.25C4.8023 15.75 5.25 15.3023 5.25 14.75V13.75H12.75Z" />
  </Icon>
);
