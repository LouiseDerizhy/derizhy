<script lang="ts">
    import type { Snippet } from "svelte";

    let {
        title,
        backHref = "/journal",
        backLabel = "Journal",
        wide = false,
        meta,
        children,
    }: {
        title: string;
        backHref?: string;
        backLabel?: string;
        wide?: boolean;
        meta?: Snippet;
        children: Snippet;
    } = $props();
</script>

<section class="text-gray min-h-screen w-full text-base md:text-lg">
    <div
        class={[
            "mx-auto px-6 pt-32 md:pt-36",
            wide ? "max-w-[848px]" : "max-w-[728px]",
        ]}
        data-aos="fade-up"
        data-aos-duration="400"
    >
        <div class="mb-12">
            <a
                href={backHref}
                class="mb-6 inline-block text-sm transition-transform duration-300 hover:-translate-x-1 md:text-base"
            >
                <span class="fa-regular fa-chevron-left"></span>
                Back to {backLabel}
            </a>
            <h2 class="text-3xl leading-tight font-semibold sm:text-4xl">
                {title}
            </h2>
            {#if meta}
                <div class="mt-3">
                    {@render meta()}
                </div>
            {/if}
        </div>
        <div class="flex flex-col gap-12">
            {@render children()}
        </div>
    </div>
</section>
