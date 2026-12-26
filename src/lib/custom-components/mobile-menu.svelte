<script lang="ts">
    import { afterNavigate } from "$app/navigation";
    import { page } from "$app/state";
    import { menuForNav } from "#lib/data/menu.js";
    import type { Menu } from "#lib/type/data-type.js";

    let dialog: HTMLDialogElement;

    function isActive(item: Menu) {
        return item.link === "/"
            ? page.url.pathname === "/"
            : page.url.pathname.startsWith(item.link);
    }

    function close() {
        dialog.close();
    }

    // A click on the backdrop has the dialog itself as its target
    function handleClick(event: MouseEvent) {
        if (event.target === dialog) close();
    }

    afterNavigate(close);
</script>

<svelte:window onclick={handleClick} />

<button
    type="button"
    onclick={() => dialog.showModal()}
    class="hover:text-yellow -mr-2.5 flex h-11 w-11 shrink-0 items-center justify-center text-2xl transition-colors duration-300 lg:hidden"
    aria-label="Open navigation menu"
    aria-haspopup="dialog"
>
    <i class="fa-solid fa-bars"></i>
</button>

<dialog
    bind:this={dialog}
    aria-label="Navigation menu"
    class="bg-lightgray fixed inset-y-0 right-0 left-auto h-dvh max-h-none w-80 max-w-[85vw] translate-x-full overflow-y-auto overscroll-contain text-white transition-[translate,display,overlay] transition-discrete duration-300 backdrop:bg-black/0 backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:translate-x-0 open:backdrop:bg-black/50 motion-reduce:transition-none starting:open:translate-x-full starting:open:backdrop:bg-black/0"
>
    <div class="min-h-full px-8 pt-3.5 pb-10">
        <button
            type="button"
            onclick={close}
            class="hover:text-yellow -mr-4.5 mb-4 ml-auto flex h-11 w-11 items-center justify-center text-2xl transition-colors duration-300"
            aria-label="Close navigation menu"
        >
            <i class="fa-solid fa-xmark"></i>
        </button>

        <nav>
            <ul class="flex flex-col gap-2">
                {#each menuForNav as item (item.title)}
                    <li>
                        <a
                            href={item.link}
                            onclick={close}
                            aria-current={page.url.pathname === item.link
                                ? "page"
                                : undefined}
                            class={[
                                "hover:text-yellow block py-2 text-xl font-semibold transition-colors duration-300",
                                isActive(item) && "text-yellow",
                            ]}
                        >
                            {item.title}
                        </a>
                        {#if isActive(item) && item.subMenu}
                            <ul class="mb-2 border-l border-white/15 pl-4">
                                {#each item.subMenu as section (section.title)}
                                    <li>
                                        <a
                                            href={item.link + section.link}
                                            onclick={close}
                                            class="hover:text-yellow block py-2.5 text-white/80 transition-colors duration-300"
                                        >
                                            {section.title}
                                        </a>
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                    </li>
                {/each}
            </ul>
        </nav>
    </div>
</dialog>
