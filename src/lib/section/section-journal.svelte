<script lang="ts">
    import SearchBar from "#lib/custom-components/search-bar.svelte";
    import { journalMenu } from "#lib/data/journal.js";
    import type { JournalMenu } from "#lib/type/data-type.js";
    import { typeCount } from "#lib/utils/index.js";

    let { isJournalPage = false }: { isJournalPage?: boolean } = $props();

    let search: string = $state("");
    let selectedType: string[] = $state(["All"]);

    let journalData: JournalMenu[] = $derived.by(() => {
        let filtered = journalMenu;

        if (!selectedType.includes("All")) {
            filtered = filtered.filter((item) =>
                item.type.some((t) => selectedType.includes(t)),
            );
        }

        if (search.trim().length > 0) {
            const query = search.toLowerCase();

            filtered = filtered.filter((item) => {
                const inTitle = item.title.toLowerCase().includes(query);
                const inDescription = item.description
                    ?.toLowerCase()
                    .includes(query);
                const inKeyword = item.keyword.some((d) =>
                    d.toLowerCase().includes(query),
                );
                const inType = item.type.some((t) =>
                    t.toLowerCase().includes(query),
                );

                return inTitle || inKeyword || inDescription || inType;
            });
        }

        return isJournalPage ? filtered : filtered.slice(0, 6);
    });
</script>

<section
    id="journal"
    class={["text-gray w-full px-6", isJournalPage && "min-h-screen"]}
>
    <div class="mx-auto max-w-[800px] pt-32 md:pt-36">
        <h2
            class="mb-10 text-4xl font-semibold sm:text-5xl"
            data-aos="fade-up"
            data-aos-duration="400"
        >
            Journal
        </h2>
        {#if isJournalPage}
            <SearchBar
                bind:search
                bind:selectedType
                types={typeCount(journalMenu)}
                placeholder="Search Journal..."
                disableType={false}
            />
            <div class="mt-10 mb-5" data-aos="fade-up" data-aos-duration="400">
                Showing <span class="font-semibold">{journalData.length}</span>
                journal{journalData.length > 1 ? "s" : ""} in
                <span class="text-maroon font-semibold">
                    {selectedType.join(", ")}
                </span>
            </div>
        {/if}
        <div
            class="divide-gray/15 border-gray/15 divide-y border-y"
            data-aos="fade-up"
            data-aos-duration="400"
        >
            {#each journalData as item (item.title)}
                <a
                    href={item.link}
                    class="group flex items-start gap-5 py-6 sm:items-center"
                >
                    <div
                        class="bg-gray flex h-14 w-14 shrink-0 items-center justify-center rounded-sm text-2xl text-white"
                    >
                        {#if item.icon.type === "svg"}
                            <img src={item.icon.src} alt="" class="h-8 w-8" />
                        {:else}
                            <span class={item.icon.src} aria-hidden="true"
                            ></span>
                        {/if}
                    </div>
                    <div
                        class="flex grow flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
                    >
                        <div>
                            <h3
                                class="group-hover:text-maroon text-lg font-semibold transition-colors duration-300 sm:text-xl"
                            >
                                {item.title}
                            </h3>
                            <p class="text-gray/70 mt-1 text-sm md:text-base">
                                {item.description}
                            </p>
                        </div>
                        <span class="text-gray/70 shrink-0 text-sm">
                            {item.time}
                        </span>
                    </div>
                    <span
                        class="fa-regular fa-chevron-right text-sm transition-transform duration-300 group-hover:translate-x-1 max-sm:hidden"
                        aria-hidden="true"
                    ></span>
                </a>
            {/each}
        </div>
        {#if !isJournalPage}
            <div class="mt-12" data-aos="fade-up" data-aos-duration="400">
                <a
                    href="/journal"
                    class="bg-gray hover:bg-lightgray inline-block rounded-sm px-6 py-3 text-white transition-colors duration-300"
                >
                    View All Journals
                </a>
            </div>
        {/if}
    </div>
</section>
