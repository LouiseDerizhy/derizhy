<script lang="ts">
    import JournalArticle from "#lib/custom-components/journal-article.svelte";
    import JournalSection from "#lib/custom-components/journal-section.svelte";
    import JournalTimeline from "#lib/custom-components/journal-timeline.svelte";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();
</script>

<JournalArticle
    title={data.title}
    backHref="/journal/visited-buddhist-site"
    backLabel="Visited Buddhist Site"
>
    {#snippet meta()}
        <a
            href={data.locationLink}
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-maroon transition-colors duration-300"
        >
            <span class="fa-regular fa-location-dot"></span>
            {data.location}
        </a>
    {/snippet}

    <JournalSection title="My Story About It" paragraphs={data.story}>
        <img
            src={data.pic}
            alt={data.title}
            class="mb-6 aspect-[9/11] w-full rounded-sm object-cover md:float-left md:mr-8 md:mb-4 md:w-72"
        />
    </JournalSection>
    <JournalSection title="Memorable Visit Timeline">
        <JournalTimeline
            items={data.timeline.map(({ event, time, link }) => ({
                label: event,
                time,
                link,
            }))}
        />
    </JournalSection>
    <JournalSection title="Google Maps">
        <iframe
            title={data.title}
            src={data.embedMap}
            class="h-[300px] w-full rounded-sm"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
    </JournalSection>
    <nav
        aria-label="Other sites"
        class="border-gray/15 grid grid-cols-2 gap-6 border-t pt-6"
    >
        {#if data.prev}
            <a href={data.prev.link} class="group">
                <span class="text-gray/70 text-sm">
                    <span class="fa-regular fa-chevron-left" aria-hidden="true"
                    ></span>
                    Previous
                </span>
                <span
                    class="group-hover:text-maroon mt-1 block text-base font-semibold transition-colors duration-300"
                >
                    {data.prev.title}
                </span>
            </a>
        {/if}
        {#if data.next}
            <a href={data.next.link} class="group col-start-2 text-right">
                <span class="text-gray/70 text-sm">
                    Next
                    <span class="fa-regular fa-chevron-right" aria-hidden="true"
                    ></span>
                </span>
                <span
                    class="group-hover:text-maroon mt-1 block text-base font-semibold transition-colors duration-300"
                >
                    {data.next.title}
                </span>
            </a>
        {/if}
    </nav>
</JournalArticle>
