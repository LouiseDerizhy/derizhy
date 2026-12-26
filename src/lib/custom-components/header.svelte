<script lang="ts">
    import { browser } from '$app/env';
    import { page } from "$app/state";
    import logo from "#lib/assets/svg/logo.svg";
    import { menuForNav } from "#lib/data/menu.js";
    import { getLink } from "#lib/utils/index.js";
    import { onDestroy, onMount } from "svelte";

    let openDropdown: string | null = $state(null);
    let isDrawerOpen = $state(false);

    function toggleDropdown(title: string) {
        openDropdown = openDropdown === title ? null : title;
    }

    function toggleDrawer() {
        isDrawerOpen = !isDrawerOpen;
    }

    function closeDrawer() {
        isDrawerOpen = false;
    }

    function handleDrawerClickOutside(event: MouseEvent) {
        const dropdowns = document.querySelectorAll("[data-dropdown]");
        let clickedInside = false;

        dropdowns.forEach((dropdown) => {
            if (dropdown.contains(event.target as Node)) {
                clickedInside = true;
            }
        });

        if (!clickedInside) {
            openDropdown = null;
        }
    }

    function handleSidebarClickOutside(event: MouseEvent) {
        const sidebar = document.querySelector("aside");
        let clickedInside = false;

        if (sidebar === (event.target as Node)) {
            clickedInside = true;
        }

        if (!clickedInside) {
            closeDrawer();
        }
    }

    onMount(() => {
        if (browser) {
            document.addEventListener("mousedown", handleDrawerClickOutside);
            document.addEventListener("mousedown", handleSidebarClickOutside);
        }
    });

    onDestroy(() => {
        if (browser) {
            document.removeEventListener("mousedown", handleDrawerClickOutside);
            document.removeEventListener(
                "mousedown",
                handleSidebarClickOutside,
            );
        }
    });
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
        <ul class="flex justify-end gap-6 xl:gap-10">
            {#each menuForNav as item (item.title)}
                <li class="relative" data-dropdown>
                    {#if item.subMenu && page.url.pathname.startsWith(item.link)}
                        <button
                            onclick={() => toggleDropdown(item.title)}
                            class="relative flex items-center gap-2 text-white transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 after:content-[''] hover:after:w-full"
                        >
                            {item.title}
                            <i
                                class={`fa-solid fa-chevron-down text-sm transition-transform duration-300 ${openDropdown === item.title && item.subMenu ? "rotate-180" : ""}`}
                            ></i>
                        </button>
                    {:else}
                        <a
                            href={item.link}
                            class="relative flex items-center gap-2 text-white transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 after:content-[''] hover:after:w-full"
                        >
                            {item.title}
                        </a>
                    {/if}

                    {#if openDropdown === item.title && item.subMenu}
                        <div
                            class="border-yellow bg-gray animate-fadeInSlide absolute left-0 z-40 mt-3 min-w-[10rem] overflow-hidden rounded-sm border shadow-lg backdrop-blur-md"
                        >
                            <ul class="py-2 text-base">
                                {#each item.subMenu as subItem (subItem.title)}
                                    <li>
                                        <a
                                            href={getLink(
                                                item.link,
                                                subItem.link,
                                            )}
                                            class="hover:text-gray hover:bg-yellow block w-full px-5 py-2 text-left text-white transition-all duration-300"
                                        >
                                            {subItem.title}
                                        </a>
                                    </li>
                                {/each}
                            </ul>
                        </div>
                    {/if}
                </li>
            {/each}
        </ul>
    </nav>

    <!-- MOBILE BUTTON -->
    <div class="flex w-6/12 justify-end lg:hidden">
        <button
            class="text-2xl transition hover:scale-110 hover:duration-300"
            type="button"
            aria-label="Open navigation menu"
            onclick={toggleDrawer}
        >
            <i class="fa-solid fa-bars"></i>
        </button>
    </div>
</header>

<aside
    class={`bg-lightgray fixed top-0 right-0 z-40 h-screen w-80 transform transition-transform duration-500 ${
        isDrawerOpen ? "translate-x-0" : "translate-x-full"
    }`}
>
    <button
        type="button"
        onclick={closeDrawer}
        class="group absolute end-2.5 top-2.5 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-transparent text-lg text-white"
        aria-label="Close sidebar"
    >
        <span
            class="fa-solid fa-xmark transition group-hover:rotate-180 group-hover:duration-500"
        ></span>
    </button>

    <div class="flex flex-col gap-4 px-8 py-16">
        {#each menuForNav as item (item.title)}
            <div>
                <a
                    class="text-yellow mb-2 text-3xl font-semibold"
                    href={getLink(item.link, "")}
                >
                    {item.title}
                </a>
                <div class="flex flex-col text-xl text-white">
                    {#if item.subMenu}
                        {#each item.subMenu as subItem (subItem.title)}
                            <a
                                href={getLink(item.link, subItem.link)}
                                onclick={closeDrawer}
                                class="hover:bg-maroon rounded-sm p-2 pl-4 transition-all duration-300"
                            >
                                {subItem.title}
                            </a>
                        {/each}
                    {/if}
                </div>
            </div>
        {/each}
    </div>
</aside>
