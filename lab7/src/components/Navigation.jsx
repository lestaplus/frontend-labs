import { useLocation } from 'react-router-dom';
import PageLink from './UI/PageLink';

function Navigation() {
  const { pathname } = useLocation();
  const isGalleryPage = pathname === '/gallery';

  return isGalleryPage ? (
    <PageLink to="/bio">Personal page</PageLink>
  ) : (
    <PageLink to="/gallery">Gallery</PageLink>
  );
}

export default Navigation;
