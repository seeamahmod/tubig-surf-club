import { Icon, type IconProps } from "./Icon";

export const SailboatIcon = (props: IconProps) => (
  <Icon {...props}>
    <polygon points="13.75 9.25 6.25 9.25 6.25 1.75 13.75 9.25" />
    <line x1="6.25" y1="9.25" x2="6.25" y2="12.25" />
    <path d="M1.75,12.25h14.5l-1.703,2.555c-.185,.278-.498,.445-.832,.445H4.285c-.334,0-.647-.167-.832-.445l-1.703-2.555Z" />
  </Icon>
);
