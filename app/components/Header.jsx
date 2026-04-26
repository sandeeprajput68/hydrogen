import {NavLink} from 'react-router';
import {useAside} from '~/components/Aside';

import HeaderMenu from './header/HeaderMenu';
import HeaderCtas from './header/HeaderCtas';

export default function Header({
  header,
  isLoggedIn,
  cart,
  publicStoreDomain,
}) {
  const {shop, menu} = header;
  const {open} = useAside();

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b">
      <button
        className="md:hidden text-2xl"
        onClick={() => open('mobile')}
      >☰
      </button>
    {/* Logo */}
      <NavLink to="/">
        <strong>{shop.name}</strong>
      </NavLink>

      {/* DESKTOP MENU */}
      <div className="hidden md:block">
        <HeaderMenu
          menu={menu}
          viewport="desktop"
          primaryDomainUrl={shop.primaryDomain.url}
          publicStoreDomain={publicStoreDomain}
        />
      </div>

      {/* RIGHT SIDE */}
      <HeaderCtas isLoggedIn={isLoggedIn} cart={cart} />

    </header>
  );
}