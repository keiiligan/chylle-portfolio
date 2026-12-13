import Icon from "./Icon";

function IconButton({ icon, label, href, className = "", ...rest }) {
  const classes = `inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-divider text-text transition-colors hover:bg-soft ${className}`;

  if (href) {
    return (
      <a href={href} aria-label={label} className={classes} {...rest}>
        <Icon name={icon} />
      </a>
    );
  }

  return (
    <button type="button" aria-label={label} className={classes} {...rest}>
      <Icon name={icon} />
    </button>
  );
}

export default IconButton;
