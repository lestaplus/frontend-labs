function Image({ src, href, className, alt, width }) {
  const img = <img src={src} className={className} alt={alt} width={width} />;

  if (!href) return img;

  return (
    <a href={href} target="_blank">
      {img}
    </a>
  );
}

export default Image;
