<script lang="ts">
    import { parseCustomHTML } from "#lib/utils/index.js";
    import type { Snippet } from "svelte";

    let {
        title,
        paragraphs = [],
        children,
    }: {
        title: string;
        paragraphs?: string[];
        children?: Snippet;
    } = $props();
</script>

<div class="flow-root">
    <h3 class="mb-4 text-xl font-semibold sm:text-2xl">
        {title}
    </h3>
    {@render children?.()}
    {#each paragraphs as p, i (i)}
        <p class="mb-4 max-w-[680px] leading-relaxed last:mb-0">
            <!-- eslint-disable-next-line svelte/no-at-html-tags -->
            {@html parseCustomHTML(p, false)}
        </p>
    {/each}
</div>
