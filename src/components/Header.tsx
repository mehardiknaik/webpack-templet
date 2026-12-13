import { NavLink, Outlet } from 'react-router';
import style from './Header.module.scss';
import { TopLoader } from './TopLoader';

/** Adds style.active to the link of the current page. */
const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${style.link} ${style.active}` : style.link;

const Header = () => {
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
        <Outlet />
      </main>
    </>
  );
};

export default Header;
