<script lang="ts">
    import {
        databaseSkill,
        frameworkSkill,
        languageSkill,
    } from "#lib/data/portfolio/skill.js";

    const groups = [
        { title: "Languages", skills: languageSkill },
        { title: "Frameworks", skills: frameworkSkill },
        { title: "Databases", skills: databaseSkill },
    ];
</script>

<section id="skill" class="text-gray w-full px-6">
    <div
        class="mx-auto max-w-[1120px] pt-32 md:pt-36"
        data-aos="fade-up"
        data-aos-duration="400"
    >
        <h2 class="mb-10 text-4xl font-semibold sm:text-5xl">Skills</h2>
        <div class="flex flex-col gap-10">
            {#each groups as group (group.title)}
                <div class="grid gap-4 md:grid-cols-[240px_1fr] md:gap-10">
                    <h3 class="text-lg font-semibold">{group.title}</h3>
                    <div
                        class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
                    >
                        {#each group.skills as item (item.skill)}
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                class="border-gray/15 hover:border-gray/40 flex items-center gap-3 rounded-sm border p-3 transition-colors duration-300"
                            >
                                <span
                                    class="bg-gray flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-lg text-white"
                                >
                                    {#if item.icon.type === "svg"}
                                        <img
                                            src={item.icon.src}
                                            alt=""
                                            class="h-5 w-5"
                                        />
                                    {:else}
                                        <span
                                            class={item.icon.src}
                                            aria-hidden="true"
                                        ></span>
                                    {/if}
                                </span>
                                <span class="min-w-0 text-sm">{item.skill}</span
                                >
                            </a>
                        {/each}
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>
