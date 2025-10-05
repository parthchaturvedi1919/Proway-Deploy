// DropdownToggleLink component
const DropdownToggleLink = ({ title, className = 'dropdown-item dropdown-toggle', ...props }) => {
  return (
    <a
      href="#"
      role="button"
      data-bs-toggle="dropdown"
      aria-expanded="false"
      className={className}
      {...props}
    >
      {title}
    </a>
  );
};

export default DropdownToggleLink;
