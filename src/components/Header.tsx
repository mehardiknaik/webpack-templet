import { NavLink, Outlet, useLocation } from 'react-router';
import style from './Header.module.scss';
import { TopLoader } from './TopLoader';
import { ErrorBoundary } from './ErrorBoundary';
import { Suspense } from 'react';

/** Adds style.active to the link of the current page. */
const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${style.link} ${style.active}` : style.link;

const Header = () => {
  useLocation();
  return (
    <>
      <TopLoader />
      <nav className={style.nav}>
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        {/* Also active on /blogs/<slug>. */}
        <NavLink to="/blogs" className={linkClass}>
          Blogs
        </NavLink>
      </nav>
      <main>
        <ErrorBoundary>
          <Suspense>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
    </>
  );
};

export default Header;
