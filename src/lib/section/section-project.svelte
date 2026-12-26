<script lang="ts">
    import SearchBar from "#lib/custom-components/search-bar.svelte";
    import SkillBadge from "#lib/custom-components/skill-badge.svelte";
    import { project } from "#lib/data/portfolio/project.js";
    import type { Project } from "#lib/type/data-type.js";
    import { parseCustomHTML, typeCount } from "#lib/utils/index.js";
    import AOS from "aos";
    import { slide } from "svelte/transition";

    let search: string = $state("");
    let selectedType: string[] = $state(["All"]);
    let openDetail: number[] = $state([]);

    let projectData: Project[] = $derived.by(() => {
        let filtered = project;

        if (!selectedType.includes("All")) {
            filtered = filtered.filter((item) =>
                item.type.some((t) => selectedType.includes(t)),
            );
        }

        if (search.trim().length > 0) {
            const query = search.trim().toLowerCase();

            filtered = filtered.filter((item) => {
                const inTitle = item.title.toLowerCase().includes(query);
                const inSubtitle = item.subtitle?.toLowerCase().includes(query);
                const inDescription = item.description.some((d) =>
                    d.toLowerCase().includes(query),
                );
                const inType = item.type.some((t) =>
                    t.toLowerCase().includes(query),
                );
                const inTech = [item.highlightTech.title, ...item.techs].some(
                    (t) => t.toLowerCase().includes(query),
                );

                return (
                    inTitle || inSubtitle || inDescription || inType || inTech
                );
            });
        }

        return filtered;
    });

    let leftColumn: Project[] = $derived(
        projectData.filter((_, index) => index % 2 === 0),
    );

    let rightColumn: Project[] = $derived(
        projectData.filter((_, index) => index % 2 !== 0),
    );

    function openDetailFn(selectedId: number) {
        if (!openDetail.includes(selectedId)) {
            openDetail = [...openDetail, selectedId];
        } else {
            openDetail = openDetail.filter((id) => id !== selectedId);
        }
    }

    $effect(() => {
        if (projectData) {
            setTimeout(() => AOS.refreshHard(), 100);
        }
    });
</script>

{#snippet projectCard(item: Project)}
    {@const isOpen = openDetail.includes(item.id)}
    <div
        class="border-gray/15 hover:border-gray/40 text-gray rounded-sm border bg-white transition-colors duration-300"
    >
        <button
            type="button"
            class="block w-full p-6 text-left"
            aria-expanded={isOpen}
            onclick={() => openDetailFn(item.id)}
        >
            <span class="flex items-start gap-4">
                <span
                    class="bg-gray flex h-12 w-12 shrink-0 items-center justify-center rounded-sm text-xl text-white"
                >
                    <span class={item.icon} aria-hidden="true"></span>
                </span>
                <span class="min-w-0 grow">
                    <span class="block text-lg leading-snug font-semibold">
                        {item.title}
                    </span>
                    <span class="text-gray/70 mt-0.5 block text-sm">
                        {item.subtitle}
                    </span>
                </span>
                <span
                    class="fa-regular fa-chevron-down mt-1 text-sm transition-transform duration-300"
                    class:rotate-180={isOpen}
                    aria-hidden="true"
                ></span>
            </span>

            <span
                class="text-gray/70 mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm"
            >
                <span>
                    <span
                        class="{item.highlightTech.logo} mr-1"
                        aria-hidden="true"
                    ></span>
                    {item.highlightTech.title}
                </span>
                <span>{item.type.join(", ")}</span>
                <span>{item.time}</span>
            </span>

            <span class="mt-4 flex flex-wrap items-center gap-2 text-xs">
                {#each isOpen ? item.techs : item.techs.slice(0, 4) as tech (tech)}
                    <SkillBadge name={tech} />
                {/each}
                {#if !isOpen && item.techs.length > 4}
                    <span
                        class="text-gray/70 px-1"
                        title={item.techs.slice(4).join(", ")}
                    >
                        +{item.techs.length - 4} more
                    </span>
                {/if}
            </span>
        </button>

        {#if isOpen}
            <div transition:slide={{ duration: 300 }}>
                <div
                    class="border-gray/15 mx-6 border-t py-6 text-sm leading-relaxed xl:text-base"
                >
                    {#each item.description as desc, i (i)}
                        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
                        {@html parseCustomHTML(desc, false)}<br />
                    {/each}

                    <h3 class="mt-6 mb-3 font-semibold">Project Resources</h3>
                    {#if item.media.length > 0}
                        <div class="flex flex-wrap gap-2">
                            {#each item.media as media (media.title)}
                                <a
                                    class="border-gray/20 hover:border-gray rounded-sm border px-4 py-2 text-sm transition-colors duration-300"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    href={media.url}
                                >
                                    <span
                                        class="{media.typeSymbol.src} mr-1"
                                        aria-hidden="true"
                                    ></span>
                                    {media.title}
                                </a>
                            {/each}
                        </div>
                    {:else}
                        <p class="text-gray/70">
                            Documentation is not available due to organization
                            confidentiality.
                        </p>
                    {/if}
                </div>
            </div>
        {/if}
    </div>
{/snippet}

<section id="project" class="text-gray w-full px-6">
    <div class="mx-auto max-w-[1120px] pt-32 md:pt-36">
        <h2
            class="mb-10 text-4xl font-semibold sm:text-5xl"
            data-aos="fade-up"
            data-aos-duration="400"
        >
            Projects
        </h2>
        <div>
            <SearchBar
                bind:search
                bind:selectedType
                types={typeCount(project)}
                placeholder="Search Projects..."
                disableType={false}
            />
            <div class="mt-10 mb-5" data-aos="fade-up" data-aos-duration="400">
                Showing <span class="font-semibold">{projectData.length}</span>
                project{projectData.length > 1 ? "s" : ""} in
                <span class="text-maroon font-semibold">
                    {selectedType.join(", ")}
                </span>
            </div>
            <div data-aos="fade-up" data-aos-duration="400">
                <div class="flex flex-col gap-6 md:hidden">
                    {#each projectData as item (item.id)}
                        {@render projectCard(item)}
                    {/each}
                </div>

                <div class="hidden grid-cols-2 items-start gap-6 md:grid">
                    <div class="flex min-w-0 flex-col gap-6">
                        {#each leftColumn as item (item.id)}
                            {@render projectCard(item)}
                        {/each}
                    </div>

                    <div class="flex min-w-0 flex-col gap-6">
                        {#each rightColumn as item (item.id)}
                            {@render projectCard(item)}
                        {/each}
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
