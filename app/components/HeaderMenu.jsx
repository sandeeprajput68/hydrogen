import { NavLink } from 'react-router';
import { useAside } from '~/components/Aside';
import { HeaderMenu } from '~/components/HeaderMenu';

function activeLinkStyle({ isActive, isPending }) {
  return {
    fontWeight: isActive ? 'bold' : undefined,
    color: isPending ? 'grey' : 'black',
  };
}

function MenuItem({ item, close, publicStoreDomain, primaryDomainUrl }) {
  if (!item.url) return null;

  const url =
    item.url.includes('myshopify.com') ||
    item.url.includes(publicStoreDomain) ||
    item.url.includes(primaryDomainUrl)
      ? new URL(item.url).pathname
      : item.url;

  return (
    <li>
      <NavLink to={url} onClick={close} prefetch="intent" style={activeLinkStyle}>
        {item.title}
      </NavLink>
      {item.items?.length > 0 && (
        <ul className="submenu">
          {item.items.map((child) => (
            <MenuItem key={child.id} item={child} close={close}
              publicStoreDomain={publicStoreDomain}
              primaryDomainUrl={primaryDomainUrl}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export function HeaderMenu({ menu, primaryDomainUrl, viewport, publicStoreDomain }) {
  const className = `header-menu-${viewport}`;
  const { close } = useAside();

  return (
    <nav className={className} role="navigation">
      <ul className="menu-root">
        {menu.items.map((item) => (
          <MenuItem key={item.id} item={item} close={close}
            publicStoreDomain={publicStoreDomain}
            primaryDomainUrl={primaryDomainUrl}
          />
        ))}
      </ul>
    </nav>
  );
}