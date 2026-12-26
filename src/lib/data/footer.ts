import type { FooterData } from "#lib/type/data-type.js";

export const footerData: FooterData = {
    sections: [
        {
            title: "Explore",
            links: [
                { title: "Home", href: "/" },
                { title: "Portfolio", href: "/portfolio" },
                { title: "Software", href: "/software" },
                { title: "Journal", href: "/journal" },
            ],
        },
        {
            title: "Portfolio",
            links: [
                { title: "Profile", href: "/portfolio#profile" },
                { title: "Skill", href: "/portfolio#skill" },
                { title: "Experience", href: "/portfolio#experience" },
                { title: "Project", href: "/portfolio#project" },
                { title: "Education", href: "/portfolio#education" },
            ],
        },
        {
            title: "More About Me",
            links: [
                {
                    title: "Speedcubing",
                    href: "https://www.worldcubeassociation.org/persons/2018DERI01",
                    target: "_blank",
                },
                {
                    title: "Myers-Briggs Type Indicator",
                    href: "https://www.16personalities.com/profiles/39b4ed81dddba",
                    target: "_blank",
                },
                {
                    title: "Visited Buddhist Site",
                    href: "/journal/visited-buddhist-site",
                },
            ],
        },
        {
            title: "Contact Me",
            links: [
                {
                    title: "Whatsapp",
                    href: "https://wa.me/6282367319569",
                    target: "_blank",
                },
                {
                    title: "Email",
                    href: "mailto:louise.derizhy@gmail.com",
                    target: "_blank",
                },
                {
                    title: "Telegram",
                    href: "https://t.me/derizhylouise",
                    target: "_blank",
                },
                {
                    title: "LINE",
                    href: "https://line.me/R/ti/p/eo96yTt8Ix",
                    target: "_blank",
                },
            ],
        },
    ],
    social: [
        {
            label: "Instagram",
            icon: "fab fa-instagram",
            link: "https://www.instagram.com/derizheese",
        },
        {
            label: "Facebook",
            icon: "fab fa-facebook",
            link: "https://www.facebook.com/derizhylouise",
        },
        {
            label: "LinkedIn",
            icon: "fab fa-linkedin",
            link: "https://www.linkedin.com/in/louisederizhy",
        },
        {
            label: "Github",
            icon: "fab fa-github",
            link: "https://github.com/LouiseDerizhy",
        },
    ],
};
