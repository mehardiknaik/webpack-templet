import { NavLink, Outlet } from 'react-router';
import style from './Header.module.scss';
const Header = () => {
  return (
    <>
      <nav className={style.nav}>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Header;
