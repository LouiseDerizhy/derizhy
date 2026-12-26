<script lang="ts">
    import Avatar from "#lib/assets/image/profile/derizhy.webp";
    import ContactIcons from "#lib/custom-components/contact-icons.svelte";
    import {
        curriculumVitae,
        portfolioContactData,
    } from "#lib/data/contact.js";
</script>

<section
    id="profile"
    class="bg-gray flex min-h-screen w-full flex-col items-center justify-center px-6 pt-28 pb-16 text-white"
>
    <div class="text-center" data-aos="fade-up" data-aos-duration="400">
        <h2 class="mb-2 text-xl font-semibold tracking-wide sm:text-3xl">
            Hi! I am
            <span class="text-yellow whitespace-nowrap">Louise Derizhy</span>
        </h2>
        <p class="mb-8 text-4xl font-extrabold sm:text-5xl">
            A Software Engineer
        </p>
        <p class="text-lg sm:text-xl">
            Specializing in Full-Stack Development, Backend Systems, and
            Enterprise Applications.
        </p>
        <img
            src={Avatar}
            alt="Louise Derizhy"
            class="mx-auto my-8 h-40 w-40 rounded-full"
        />
        <a
            href={curriculumVitae.link}
            download="Louise-Derizhy-CV.pdf"
            class="bg-yellow text-gray hover:bg-yellow/80 mb-8 inline-flex items-center gap-2 rounded-sm px-6 py-3 font-medium transition-colors duration-300"
        >
            <span class={curriculumVitae.icon}></span>
            {curriculumVitae.label}
        </a>
        <ContactIcons contacts={portfolioContactData} />
    </div>
</section>
