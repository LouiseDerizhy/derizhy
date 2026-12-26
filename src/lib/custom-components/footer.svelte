<script lang="ts">
    import ContactIcons from "#lib/custom-components/contact-icons.svelte";
    import { footerData } from "#lib/data/footer.js";
</script>

<footer id="footer" class="bg-gray relative z-20 px-6 text-white select-none">
    <div class="mx-auto max-w-[1120px] pt-16 pb-8">
        <div class="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {#each footerData.sections as section (section.title)}
                <div>
                    <h2 class="mb-4 font-semibold">{section.title}</h2>
                    <ul class="flex flex-col gap-2.5">
                        {#each section.links as link (link.title)}
                            <li>
                                <a
                                    class="hover:text-yellow text-sm text-white/80 transition-colors duration-300"
                                    href={link.href}
                                    target={link.target}
                                    rel={link.target === "_blank"
                                        ? "noopener noreferrer"
                                        : undefined}
                                >
                                    {link.title}
                                </a>
                            </li>
                        {/each}
                    </ul>
                </div>
            {/each}
        </div>
        <div
            class="mt-12 flex flex-col items-center gap-6 border-t border-white/15 pt-8 md:flex-row-reverse md:justify-between"
        >
            <ContactIcons contacts={footerData.social} />
            <p class="text-sm text-white/80">© 2026 Louise Derizhy</p>
        </div>
    </div>
</footer>
