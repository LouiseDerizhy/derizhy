<script lang="ts">
    import Avatar from "#lib/assets/image/profile/derizhy.webp";
    import ContactIcons from "#lib/custom-components/contact-icons.svelte";
    import { homeContactData } from "#lib/data/contact.js";
</script>

<section
    id="home"
    class="bg-gray flex min-h-screen w-full flex-col items-center justify-center px-6 pt-28 pb-16 text-white"
>
    <div class="text-center" data-aos="fade-up" data-aos-duration="400">
        <h2 class="mb-8 text-4xl font-semibold tracking-wide sm:text-5xl">
            Hi! I am
            <span class="text-yellow whitespace-nowrap">Louise Derizhy</span>
        </h2>
        <p class="text-lg sm:text-xl">
            By profession, I'm a
            <span class="font-semibold">Software Engineer</span>.<br />
            Outside of coding, I'm deeply involved in
            <span class="font-semibold">Organizations</span>, passionate about
            <span class="font-semibold">Public Speaking</span>,
            <br class="hidden lg:block" />
            and love solving Rubik's cubes as a
            <span class="font-semibold">Speedcuber</span>.
        </p>
        <img
            src={Avatar}
            alt="Louise Derizhy"
            class="mx-auto my-8 h-40 w-40 rounded-full"
        />
        <div class="mb-8 flex flex-wrap justify-center gap-3">
            <a
                href="/portfolio"
                class="bg-yellow text-gray hover:bg-yellow/80 rounded-sm border border-transparent px-6 py-3 font-medium transition-colors duration-300"
            >
                Portfolio
            </a>
            <a
                href="/journal"
                class="rounded-sm border border-white/30 px-6 py-3 font-medium transition-colors duration-300 hover:border-white"
            >
                Journal
            </a>
        </div>
        <ContactIcons contacts={homeContactData} />
    </div>
</section>
