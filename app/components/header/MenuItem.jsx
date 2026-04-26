import {NavLink} from 'react-router';

export default function MenuItem({
  item,
  close,
  publicStoreDomain,
  primaryDomainUrl,
}) {
  if (!item.url) return null;

  const url =
    item.url.includes('myshopify.com') ||
    item.url.includes(publicStoreDomain) ||
    item.url.includes(primaryDomainUrl)
      ? new URL(item.url).pathname
      : item.url;

  return (
    <NavLink
      to={url}
      onClick={close}
      className="block py-1 hover:underline"
    >
      {item.title}
    </NavLink>
  );
}