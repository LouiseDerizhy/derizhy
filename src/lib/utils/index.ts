import { page } from "$app/state";
import type { SearchBarTypeCount } from "#lib/type/data-type.js";

export function getLink(baseLink: string, subLink: string): string {
    if (page.url.pathname === baseLink) {
        return subLink;
    } else {
        return baseLink + subLink;
    }
}

export function parseCustomHTML(text: string, darkTheme: boolean = true) {
    return text
        .replace(
            /\*\*(.+?)\*\*/g,
            `<span class="font-semibold ${darkTheme ? "text-yellow" : ""}">$1</span>`,
        )
        .replace(
            /^- (.+)$/gm,
            '<span class="inline-block pl-4 -indent-2.5">• $1</span>',
        );
}

export const typeCount = (data: { type: string[] }[]): SearchBarTypeCount[] => {
    const typeCountMap: Record<string, number> = {};

    for (const proj of data) {
        for (const type of proj.type) {
            typeCountMap[type] = (typeCountMap[type] || 0) + 1;
        }
    }

    const result: SearchBarTypeCount[] = [
        { type: "All", count: data.length },
        ...Object.entries(typeCountMap).map(([type, count]) => ({
            type,
            count,
        })),
    ];

    return result;
};
