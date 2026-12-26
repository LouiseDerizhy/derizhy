<script lang="ts">
    import JournalArticle from "#lib/custom-components/journal-article.svelte";
    import JournalSection from "#lib/custom-components/journal-section.svelte";
    import { theWayOfLife } from "#lib/data/journal/the-way-of-life.js";
</script>

<JournalArticle title="The Way of Life">
    {#each theWayOfLife as item (item.title)}
        <JournalSection title={item.title} paragraphs={item.paragraph} />
    {/each}
</JournalArticle>
