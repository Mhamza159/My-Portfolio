export const Button = ({
  children,
  variant = "primary",
  as = "button",
  arrow = null,
  className = "",
  ...props
}) => {
  const baseClasses =
    "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 min-h-[44px] text-sm font-sans font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap";

  const variantClasses =
    variant === "primary"
      ? "bg-ink text-paper hover:bg-accent hover:text-paper"
      : "bg-transparent text-ink border border-ink hover:bg-ink hover:text-paper";

  const arrowGlyph =
    arrow === "right" ? "→" : arrow === "upRight" ? "↗" : arrow === "down" ? "↓" : null;

  const arrowTransform =
    arrow === "right"
      ? "group-hover:translate-x-[3px]"
      : arrow === "upRight"
      ? "group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
      : arrow === "down"
      ? "group-hover:translate-y-[3px]"
      : "";

  const Component = as;

  return (
    <Component className={`${baseClasses} ${variantClasses} ${className}`} {...props}>
      <span>{children}</span>
      {arrowGlyph && (
        <span
          aria-hidden="true"
          className={`inline-block transition-transform duration-200 ease-out ${arrowTransform}`}
        >
          {arrowGlyph}
        </span>
      )}
    </Component>
  );
};
