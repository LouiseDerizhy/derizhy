<script lang="ts">
    import { education } from "#lib/data/portfolio/education.js";
</script>

<section id="education" class="text-gray w-full px-6">
    <div
        class="mx-auto max-w-[1120px] pt-32 md:pt-36"
        data-aos="fade-up"
        data-aos-duration="400"
    >
        <h2 class="mb-10 text-4xl font-semibold sm:text-5xl">Educations</h2>
        <div class="grid gap-6 md:grid-cols-2">
            {#each education as item (item.id)}
                <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="border-gray/15 hover:border-gray/40 flex items-start gap-4 rounded-sm border p-6 transition-colors duration-300"
                >
                    <img
                        src={item.logo}
                        alt=""
                        class="h-14 w-14 shrink-0 object-contain"
                    />
                    <div>
                        <h3 class="text-lg leading-snug font-semibold">
                            {item.institute}
                        </h3>
                        <p class="mt-1">{item.subject}</p>
                        <p class="text-gray/70 mt-1 text-sm">{item.time}</p>
                    </div>
                </a>
            {/each}
        </div>
    </div>
</section>
