import { siteList } from "#lib/data/journal/buddhist-site.js";
import type { PageLoad } from "./$types";

export const load: PageLoad = ({ params }) => {
    const index = siteList.findIndex((site) => site.id === params.id);

    return {
        ...siteList[index],
        prev: siteList[index - 1] ?? null,
        next: siteList[index + 1] ?? null,
    };
};
