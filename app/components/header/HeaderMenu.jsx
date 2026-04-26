import {createContext, useContext, useEffect, useState} from 'react';
import {NavLink} from 'react-router';
import {useAside} from '~/components/Aside';
import MenuItem from './MenuItem';

export default function HeaderMenu({
  menu,
  primaryDomainUrl,
  viewport,
  publicStoreDomain,
}) {
  const [activeMenu, setActiveMenu] = useState(null);
  const {close} = useAside();

  return (
    <nav className={`header-menu-${viewport}`}>
      <ul className="flex gap-6 list-none">

        {(menu?.items || []).map((item) => (
          <li
            key={item.id}
            className="relative w-full"

            // Desktop hover
            onMouseEnter={() =>
              viewport === 'desktop' && setActiveMenu(item.id)
            }
            onMouseLeave={() =>
              viewport === 'desktop' && setActiveMenu(null)
            }

            // Mobile click
            onClick={() =>
              viewport === 'mobile' &&
              setActiveMenu(activeMenu === item.id ? null : item.id)
            }
          >
            {/* Top Link + Toggle */}
            <div className="flex justify-between items-center cursor-pointer">

              <MenuItem
                item={item}
                close={close}
                primaryDomainUrl={primaryDomainUrl}
                publicStoreDomain={publicStoreDomain}
              />

              {/* Mobile Toggle Icon */}
              {viewport === 'mobile' && item.items?.length > 0 && (
                <span className="ml-2 text-lg">
                  {activeMenu === item.id ? '−' : '+'}
                </span>
              )}
            </div>

            {/* MEGA MENU */}
            {item.items?.length > 0 && activeMenu === item.id && (
              <div
                className={`
                  ${viewport === 'desktop'
                    ? 'absolute left-0 top-full w-screen bg-white shadow-lg p-8'
                    : 'relative w-full bg-gray-50 p-4 mt-2'}
                `}
              >
                <div
                  className={`
                    grid gap-6
                    ${viewport === 'desktop'
                      ? 'grid-cols-5'
                      : 'grid-cols-1'}
                  `}
                >
                  {item.items.map((child) => (
                    <div key={child.id}>
                      <h4 className="font-semibold mb-2">
                        {child.title}
                      </h4>

                      <ul className="space-y-1">
                        {child.items?.map((sub) => (
                          <li key={sub.id}>
                            <MenuItem
                              item={sub}
                              close={close}
                              primaryDomainUrl={primaryDomainUrl}
                              publicStoreDomain={publicStoreDomain}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {/* Promo block (desktop only) */}
                  {viewport === 'desktop' && (
                    <div>
                      <img
                        src="https://via.placeholder.com/300x400"
                        alt="promo"
                        className="w-full rounded-lg"
                      />
                      <p className="mt-2 font-medium">New Arrivals</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </li>
        ))}

      </ul>
    </nav>
  );
}