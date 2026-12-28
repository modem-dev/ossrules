import type { CollectionPage, Organization, WebPage, WebSite, WithContext } from 'schema-dts';

export const SITE_URL = 'https://ossrules.md';
export const SITE_NAME = 'ossrules.md';

const PUBLISHER: Organization = { '@type': 'Organization', name: 'Modem', url: 'https://modem.ai' };
const WEBSITE: WebSite = { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL };

export function webPageSchema(page: { title: string; description: string; path: string }): WithContext<WebPage> {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.title,
        description: page.description,
        url: `${SITE_URL}${page.path}`,
        isPartOf: WEBSITE,
        publisher: PUBLISHER,
    };
}

/**
 * CollectionPage schema for index pages that list other pages. The nested
 * ItemList is what tells a crawler the page is a directory over the listed URLs
 * rather than an article that happens to contain links.
 */
export function collectionPageSchema(page: {
    title: string;
    description: string;
    path: string;
    items: { name: string; path: string }[];
}): WithContext<CollectionPage> {
    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: page.title,
        description: page.description,
        url: `${SITE_URL}${page.path}`,
        isPartOf: WEBSITE,
        publisher: PUBLISHER,
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: page.items.length,
            itemListElement: page.items.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.name,
                url: `${SITE_URL}${item.path}`,
            })),
        },
    };
}
