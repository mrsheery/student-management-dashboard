import { initials } from "../utils/helpers";

export default function Avatar({ name, color = "blue", size = "md" }) {
  return <span className={`avatar avatar-${color} avatar-${size}`} aria-hidden="true">{initials(name)}</span>;
}
