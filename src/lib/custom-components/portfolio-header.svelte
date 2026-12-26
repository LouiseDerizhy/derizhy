<script lang="ts">
    import MobileMenu from "#lib/custom-components/mobile-menu.svelte";
    import logo from "#lib/assets/svg/logo.svg";
    import { menuForNav } from "#lib/data/menu.js";
    import { getLink } from "#lib/utils/index.js";

    let portfolioMenu = menuForNav.find((item) => item.title === "Portfolio")!;
</script>

<header
    class="bg-gray fixed z-30 flex h-18 w-full items-center justify-between px-6 text-white md:px-20 xl:px-40 2xl:px-60"
>
    <!-- LOGO -->
    <div class="w-full">
        <a href="/" class="flex items-center gap-3">
            <img class="h-14" src={logo} alt="logo" />
            <h1 class="text-xl font-semibold whitespace-nowrap sm:text-2xl">
                Louise Derizhy
            </h1>
        </a>
    </div>

    <!-- DESKTOP NAV -->
    <nav class="hidden justify-self-end text-base font-medium lg:block">
        <ul class="flex justify-end gap-4 xl:gap-6">
            {#each portfolioMenu.subMenu as item (item.title)}
                <li class="group relative">
                    <a
                        href={getLink(portfolioMenu.link, item.link)}
                        class="relative flex items-center gap-2 text-white after:absolute
							   after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0
							   after:bg-white after:transition-all
							   after:duration-300 after:content-[''] hover:after:w-full"
                    >
                        {item.title}
                    </a>
                </li>
            {/each}
        </ul>
    </nav>

    <MobileMenu />
</header>
