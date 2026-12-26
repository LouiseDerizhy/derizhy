<script lang="ts">
    import JournalArticle from "#lib/custom-components/journal-article.svelte";
    import JournalSection from "#lib/custom-components/journal-section.svelte";
    import { speedcubingData } from "#lib/data/journal/speedcubing.js";
</script>

<JournalArticle title="Speedcubing">
    {#each speedcubingData as item (item.title)}
        <JournalSection title={item.title} paragraphs={item.paragraph} />
    {/each}
</JournalArticle>
