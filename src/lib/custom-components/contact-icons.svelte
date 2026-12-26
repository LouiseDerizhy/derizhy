<script lang="ts">
    import type { Contact } from "#lib/type/data-type.js";

    let { contacts }: { contacts: Contact[] } = $props();
</script>

<ul class="flex flex-wrap justify-center gap-3">
    {#each contacts as contact (contact.label)}
        <li>
            <a
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.label}
                title={contact.label}
                class="hover:border-yellow hover:text-yellow flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-lg text-white transition-colors duration-300"
            >
                <span class={contact.icon}></span>
            </a>
        </li>
    {/each}
</ul>
