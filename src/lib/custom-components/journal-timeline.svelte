<script lang="ts">
    let { items }: { items: { label: string; time: string; link?: string }[] } =
        $props();
</script>

<ol class="border-gray/20 ml-1.5 list-none border-l">
    {#each items as item, i (i)}
        <li class="relative pb-6 pl-6 last:pb-0">
            <span
                class="bg-yellow border-gray absolute top-2 -left-1.5 h-3 w-3 rounded-full border-2"
                aria-hidden="true"
            ></span>
            <div
                class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
                <div>
                    {item.label}
                    {#if item.link}
                        <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="text-maroon text-sm whitespace-nowrap underline-offset-4 hover:underline"
                        >
                            See more
                            <span class="sr-only">about {item.label}</span>
                        </a>
                    {/if}
                </div>
                <span class="text-gray/70 shrink-0 text-sm">{item.time}</span>
            </div>
        </li>
    {/each}
</ol>
