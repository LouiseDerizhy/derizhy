<script lang="ts">
    import SkillBadge from "#lib/custom-components/skill-badge.svelte";
    import { experience } from "#lib/data/portfolio/experience.js";
    import { parseCustomHTML } from "#lib/utils/index.js";

    let showMoreBadge: number[] = $state([]);

    function showMoreBadgeFn(selectedId: number) {
        if (!showMoreBadge.includes(selectedId)) {
            showMoreBadge = [...showMoreBadge, selectedId];
        } else {
            showMoreBadge = showMoreBadge.filter((id) => id !== selectedId);
        }
    }
</script>

<section id="experience" class="text-gray w-full px-6">
    <div
        class="mx-auto max-w-[1120px] pt-32 md:pt-36"
        data-aos="fade-up"
        data-aos-duration="400"
    >
        <h2 class="mb-10 text-4xl font-semibold sm:text-5xl">Experiences</h2>
        <div class="divide-gray/15 border-gray/15 divide-y border-y">
            {#each experience as item (item.id)}
                {@const isOpen = showMoreBadge.includes(item.id)}
                <div
                    class="grid gap-6 py-10 md:grid-cols-[240px_1fr] md:gap-10"
                >
                    <div class="flex items-center gap-4 md:block">
                        <img
                            src={item.logo}
                            alt=""
                            class="h-14 w-14 shrink-0 object-contain md:mb-4"
                        />
                        <div>
                            <div class="font-semibold">{item.company}</div>
                            <div class="text-gray/70 mt-1 text-sm">
                                {item.time}
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3 class="mb-3 text-xl font-semibold sm:text-2xl">
                            {item.position}
                        </h3>
                        <div
                            class="max-w-[680px] text-sm leading-relaxed sm:text-base"
                        >
                            {#each item.description as desc, i (i)}
                                <!-- eslint-disable-next-line svelte/no-at-html-tags -->
                                {@html parseCustomHTML(desc, false)}<br />
                            {/each}
                        </div>
                        <div class="mt-6 flex flex-wrap items-center gap-2">
                            {#each isOpen ? item.techs : item.techs.slice(0, 4) as tech (tech)}
                                <SkillBadge name={tech} />
                            {/each}
                            {#if item.techs.length > 4}
                                <button
                                    class="text-gray/70 hover:text-maroon px-1 py-1 text-xs transition-colors duration-300"
                                    aria-expanded={isOpen}
                                    title={isOpen
                                        ? undefined
                                        : item.techs.slice(4).join(", ")}
                                    onclick={() => showMoreBadgeFn(item.id)}
                                >
                                    {isOpen
                                        ? "Show less"
                                        : `+${item.techs.length - 4} more`}
                                </button>
                            {/if}
                        </div>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>
