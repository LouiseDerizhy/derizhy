<script lang="ts">
    import JournalArticle from "#lib/custom-components/journal-article.svelte";
    import JournalSection from "#lib/custom-components/journal-section.svelte";
    import JournalTimeline from "#lib/custom-components/journal-timeline.svelte";
    import {
        organizationExperience,
        organizationIntro,
    } from "#lib/data/journal/organization.js";
</script>

<JournalArticle title="My Organization Life">
    <JournalSection
        title={organizationIntro.title}
        paragraphs={organizationIntro.paragraph}
    />
    <JournalSection title="My Organization Experiences">
        <div class="divide-gray/15 flex flex-col divide-y">
            {#each organizationExperience as item (item.name)}
                <div class="flex gap-4 py-8 first:pt-2 sm:gap-6">
                    <img
                        src={item.logo}
                        alt=""
                        class="h-12 w-12 shrink-0 object-contain sm:h-16 sm:w-16"
                    />
                    <div class="min-w-0 grow">
                        <h4 class="leading-snug font-semibold">
                            {item.name}
                        </h4>
                        <p class="text-gray/70 mt-1 text-sm">
                            {item.location} ({item.time})
                        </p>
                        <div
                            class="mt-3 mb-5 flex flex-col gap-2 leading-relaxed"
                        >
                            {#each item.description as p, i (i)}
                                <p>
                                    {p}
                                </p>
                            {/each}
                        </div>
                        <JournalTimeline
                            items={item.experience.map(
                                ({ position, time }) => ({
                                    label: position,
                                    time,
                                }),
                            )}
                        />
                    </div>
                </div>
            {/each}
        </div>
    </JournalSection>
</JournalArticle>
