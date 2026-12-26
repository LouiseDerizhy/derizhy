<script lang="ts">
    import JournalArticle from "#lib/custom-components/journal-article.svelte";
    import JournalSection from "#lib/custom-components/journal-section.svelte";
    import Map from "#lib/custom-components/map.svelte";
    import SearchBar from "#lib/custom-components/search-bar.svelte";
    import {
        buddhisSiteIntro,
        locationList,
        siteList,
    } from "#lib/data/journal/buddhist-site.js";
    import type { BuddhistSite } from "#lib/type/data-type.js";

    const locations = locationList;
    let search: string = $state("");

    let buddhistSite: BuddhistSite[] = $derived.by(() => {
        let filtered = siteList;

        if (search.trim().length > 0) {
            const query = search.toLowerCase();

            filtered = filtered.filter((item) => {
                const inName = item.title.toLowerCase().includes(query);
                const inLocation = item.location.toLowerCase().includes(query);
                return inName || inLocation;
            });
        }

        return filtered;
    });
</script>

<JournalArticle title="Visited Buddhist Site" wide>
    <JournalSection
        title={buddhisSiteIntro.title}
        paragraphs={buddhisSiteIntro.paragraph}
    />
    <JournalSection title="Interactive Map">
        <p class="mb-4 max-w-[680px] leading-relaxed">
            For better experience, I've visualized my journey into an
            interactive map. Click a pin for more information about the site, or
            a number to zoom in on sites that are close together.
        </p>
        <Map {locations}></Map>
    </JournalSection>
    <JournalSection title="My Visited Buddhist Site List">
        <SearchBar
            bind:search
            placeholder="Search Site..."
            disableType={true}
            enableDataAos={false}
        />
        <div class="text-gray mt-6 mb-5">
            Showing <span class="font-semibold">{buddhistSite.length}</span>
            site{buddhistSite.length > 1 ? "s" : ""}
        </div>
        <div
            class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10"
        >
            {#each buddhistSite as item (item.id)}
                <a href={item.link} class="group">
                    <div
                        class="bg-lightgray aspect-[9/11] overflow-hidden rounded-sm"
                    >
                        <img
                            src={item.pic}
                            alt=""
                            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                        />
                    </div>
                    <h4
                        class="group-hover:text-maroon mt-3 text-base leading-snug font-semibold transition-colors duration-300"
                    >
                        {item.title}
                    </h4>
                    <p class="text-gray/70 mt-1 text-sm">{item.location}</p>
                    <p class="text-gray/70 text-sm">{item.time}</p>
                </a>
            {/each}
        </div>
    </JournalSection>
</JournalArticle>
