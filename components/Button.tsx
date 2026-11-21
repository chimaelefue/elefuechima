import { ComponentProps } from "react";

const styles = {
  primary:
    "inline-flex h-8 items-center justify-center gap-1 rounded-md border border-paper bg-paper px-2.5 text-[13px] leading-none text-ink transition-colors hover:bg-transparent hover:text-paper",
  secondary:
    "inline-flex h-8 items-center justify-center gap-1 rounded-md border border-line bg-transparent px-2.5 text-[13px] leading-none text-paper transition-colors hover:border-paper",
};

type Variant = keyof typeof styles;

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${styles[variant]} ${className}`} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a className={`${styles[variant]} ${className}`} {...props} />;
}

export function buttonClass(variant: Variant = "primary") {
  return styles[variant];
}
