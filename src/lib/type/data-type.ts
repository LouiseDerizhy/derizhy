export type subMenu = {
    title: string;
    link: string;
};

export type Menu = {
    title: string;
    link: string;
    subMenu?: subMenu[];
};

export type MetaMenu = {
    title: string;
    link: string;
    description: string;
};

export type IconImage = {
    src: string;
    type: "svg" | "fa";
};

export type Experience = {
    id: number;
    position: string;
    company: string;
    time: string;
    logo: string;
    description: string[];
    techs: string[];
};

export type Education = {
    id: number;
    institute: string;
    subject: string;
    time: string;
    logo: string;
    link: string;
};

export type Review = {
    name: string;
    role: string;
    img: string;
    url: string;
    desc: string;
};

export type Skill = {
    skill: string;
    icon: IconImage;
    link: string;
};

export type Project = {
    id: number;
    title: string;
    subtitle: string;
    icon: string;
    highlightTech: {
        title: string;
        logo: string;
    };
    media: {
        title: string;
        url: string;
        typeSymbol: IconImage;
    }[];
    time: string;
    type: (
        | "Desktop App"
        | "Full-Stack Web"
        | "Front-End Web"
        | "Back-End"
        | "Data Analytics"
        | "Advanced Technology"
    )[];
    description: string[];
    techs: string[];
};

export type SoftwareDownload = {
    label: string;
    icon: string;
    link: string;
    size: string;
};

export type Software = {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    version: string;
    platforms: string[];
    summary: string;
    downloads: SoftwareDownload[];
    github: string;
    details: { title: string; points: string[] }[];
    techs: string[];
};

export type FooterLink = {
    title: string;
    href: string;
    target?: string;
};

export type FooterSection = {
    title: string;
    links: FooterLink[];
};

export type FooterData = {
    sections: FooterSection[];
    social: Contact[];
};

export type JournalData = {
    title: string;
    paragraph: string[];
};

export type JournalMenu = MetaMenu & {
    time: string;
    icon: IconImage;
    type: ("Hobbies" | "Organization" | "Spiritual" | "Science")[];
    keyword: string[];
};

export type OrganizationExperience = {
    position: string;
    time: string;
};

export type OrganizationJournal = {
    name: string;
    location: string;
    time: string;
    logo: string;
    description: string[];
    experience: OrganizationExperience[];
};

export type Contact = {
    icon: string;
    link: string;
    label: string;
};

export type FunFact = {
    icon: IconImage;
    link: string;
    content: string;
};

export type SearchBarTypeCount = {
    type: string;
    count: number;
};

export type BuddhistSite = MetaMenu & {
    id: string;
    location: string;
    locationLink: string;
    pic: string;
    time: string;
    embedMap: string;
    story: string[];
    timeline: BuddhistSiteTimeline[];
};

type BuddhistSiteTimeline = {
    time: string;
    event: string;
    link?: string;
};

export type SiteLocation = {
    id: string;
    title: string;
    location: string;
    date: string;
    coordinates: {
        latitude: number;
        longitude: number;
    };
    link: string;
    pic: string;
    locationLink: string;
    description?: string;
};
