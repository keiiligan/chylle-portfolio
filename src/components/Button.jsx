const variants = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary: "border-[1.5px] border-primary text-primary hover:bg-soft",
  ghost: "px-2 text-primary underline-offset-4 hover:underline",
};

function Button({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors disabled:pointer-events-none disabled:opacity-40 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;
