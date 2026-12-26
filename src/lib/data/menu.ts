import type { Menu, MetaMenu } from "#lib/type/data-type.js";
import { journalMenu } from "./journal";
import { siteList } from "./journal/buddhist-site";

export const menuForNav: Menu[] = [
    {
        title: "Home",
        link: "/",
    },
    {
        title: "Portfolio",
        link: "/portfolio",
        subMenu: [
            { title: "Profile", link: "#profile" },
            { title: "Skill", link: "#skill" },
            { title: "Experience", link: "#experience" },
            { title: "Project", link: "#project" },
            { title: "Education", link: "#education" },
        ],
    },
    {
        title: "Software",
        link: "/software",
    },
    {
        title: "Journal",
        link: "/journal",
    },
    {
        // The footer is on every page
        title: "Contact",
        link: "#footer",
    },
];

export const menu: MetaMenu[] = [
    {
        title: "",
        link: "/",
        description:
            "Louise Derizhy - A Software Engineer, Speecuber, and Public Speaker",
    },
    {
        title: "Portfolio",
        link: "/portfolio",
        description:
            "Louise Derizhy - Software Engineer specializing in full stack development with Svelte, Tailwind CSS, and TypeScript.",
    },
    {
        title: "Software",
        link: "/software",
        description:
            "Apps built by Louise Derizhy, free to download: PDF Manager and Password Storage.",
    },
    {
        title: "Journal",
        link: "/journal",
        description: "Just a random writing",
    },
    ...journalMenu,
    ...siteList,
];
