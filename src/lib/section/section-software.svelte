<script lang="ts">
    import SkillBadge from "#lib/custom-components/skill-badge.svelte";
    import { software } from "#lib/data/software.js";
    import { parseCustomHTML } from "#lib/utils/index.js";
</script>

<section id="software" class="text-gray min-h-screen w-full px-6">
    <div
        class="mx-auto max-w-[800px] pt-32 md:pt-36"
        data-aos="fade-up"
        data-aos-duration="400"
    >
        <h2 class="mb-4 text-4xl font-semibold sm:text-5xl">Software</h2>
        <p class="text-gray/70 mb-10">
            Apps I built, free to download. The source code is on GitHub.
        </p>

        <div class="flex flex-col gap-6">
            {#each software as item (item.id)}
                <article
                    id={item.id}
                    class="border-gray/15 scroll-mt-24 rounded-sm border bg-white p-6 sm:p-8"
                >
                    <div class="flex items-start gap-4">
                        <span
                            class="bg-gray flex h-14 w-14 shrink-0 items-center justify-center rounded-sm text-2xl text-white"
                        >
                            <span class={item.icon} aria-hidden="true"></span>
                        </span>
                        <div class="min-w-0">
                            <h3 class="text-xl leading-snug font-semibold">
                                {item.title}
                            </h3>
                            <p class="text-gray/70">{item.subtitle}</p>
                        </div>
                    </div>

                    <p class="mt-6 leading-relaxed">{item.summary}</p>
                    <p
                        class="text-gray/70 mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm"
                    >
                        <span>Version {item.version}</span>
                        <span>{item.platforms.join(", ")}</span>
                    </p>

                    <div class="mt-6 flex flex-wrap gap-3 text-sm">
                        {#each item.downloads as download (download.link)}
                            <a
                                href={download.link}
                                aria-label="Download {item.title} for {download.label}, {download.size}"
                                class="bg-gray hover:bg-lightgray inline-flex items-center gap-2 rounded-sm border border-transparent px-5 py-3 font-medium text-white transition-colors duration-300 max-sm:w-full"
                            >
                                <span class={download.icon} aria-hidden="true"
                                ></span>
                                {download.label}
                                <span
                                    class="font-normal text-white/70 max-sm:ml-auto"
                                >
                                    {download.size}
                                </span>
                            </a>
                        {/each}
                        <a
                            href={item.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="{item.title} on GitHub"
                            class="border-gray/20 hover:border-gray inline-flex items-center gap-2 rounded-sm border px-5 py-3 font-medium transition-colors duration-300 max-sm:w-full"
                        >
                            <span class="fa-brands fa-github" aria-hidden="true"
                            ></span>
                            GitHub
                        </a>
                    </div>

                    <details class="group border-gray/15 mt-8 border-t pt-6">
                        <summary
                            class="hover:text-maroon flex cursor-pointer list-none items-center justify-between font-medium transition-colors duration-300 [&::-webkit-details-marker]:hidden"
                        >
                            Features and details
                            <span
                                class="fa-regular fa-chevron-down text-sm transition-transform duration-300 group-open:rotate-180"
                                aria-hidden="true"
                            ></span>
                        </summary>
                        {#each item.details as detail (detail.title)}
                            <h4 class="mt-6 mb-3 font-semibold">
                                {detail.title}
                            </h4>
                            <ul
                                class="marker:text-gray/40 flex list-disc flex-col gap-2 pl-5 leading-relaxed"
                            >
                                {#each detail.points as point (point)}
                                    <li>
                                        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
                                        {@html parseCustomHTML(point, false)}
                                    </li>
                                {/each}
                            </ul>
                        {/each}
                        <h4 class="mt-6 mb-3 font-semibold">Built With</h4>
                        <div class="flex flex-wrap gap-2 text-xs">
                            {#each item.techs as tech (tech)}
                                <SkillBadge name={tech} />
                            {/each}
                        </div>
                    </details>
                </article>
            {/each}
        </div>
    </div>
</section>
