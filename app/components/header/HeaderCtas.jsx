import {Suspense} from 'react';
import {Await, NavLink} from 'react-router';
import {useAside} from '~/components/Aside';

export default function HeaderCtas({isLoggedIn, cart}) {
  return (
    <nav className="header-ctas">
      <NavLink to="/account">
        <Suspense fallback="Sign in">
          <Await resolve={isLoggedIn}>
            {(loggedIn) => (loggedIn ? 'Account' : 'Sign in')}
          </Await>
        </Suspense>
      </NavLink>
    </nav>
  );
}