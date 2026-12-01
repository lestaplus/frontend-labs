function Header({ children, ...props }) {
  return <h2 className={props.className}>{children}</h2>;
}

export default Header;
