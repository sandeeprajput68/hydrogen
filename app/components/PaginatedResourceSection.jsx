import * as React from 'react';
import {Pagination} from '@shopify/hydrogen';

export function PaginatedResourceSection({
  connection,
  children,
  ariaLabel,
  resourcesClassName = 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6',
}) {
  return (
    <Pagination connection={connection}>
      {({nodes, isLoading, NextLink}) => {
        const resourcesMarkup = nodes.map((node, index) =>
          children({node, index}),
        );

        return (
          <div className="w-full max-w-7xl mx-auto px-4 py-10">
            <div
              aria-label={ariaLabel}
              className={`${resourcesClassName} w-full`}
              role={ariaLabel ? 'region' : undefined}
            >
              {resourcesMarkup}

              {isLoading &&
                Array.from({length: 8}).map((_, i) => (
                  <SkeletonCard key={`skeleton-${i}`} />
                ))}
            </div>

            <NextLink
              preventScrollReset
              className="mx-auto mt-8 flex items-center justify-center px-8 py-3 rounded-full bg-black text-white"
            >
              {isLoading ? 'Loading...' : 'Load more'}
            </NextLink>

          </div>
        );
      }}
    </Pagination>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-200 aspect-[3/4] w-full rounded-lg"></div>

      <div className="mt-3 space-y-2">
        <div className="h-4 bg-gray-200 w-3/4 rounded"></div>
        <div className="h-4 bg-gray-200 w-1/2 rounded"></div>
      </div>
    </div>
  );
}