<script lang="ts">
    import { afterNavigate, beforeNavigate } from "$app/navigation";
    import { onDestroy, onMount } from "svelte";

    let progressBar: HTMLDivElement | null = $state(null);
    let progress: number = $state(0);
    let interval: ReturnType<typeof setInterval> | null = $state(null);

    function stopInterval() {
        if (interval) {
            clearInterval(interval);
            interval = null;
        }
    }

    onMount(() => {
        beforeNavigate(({ shallow, type, willUnload }) => {
            // Downloads and external links never reach afterNavigate
            if (willUnload) return;
            if (shallow && type === "goto") return;
            if (!progressBar) return;

            progress = 0;
            progressBar.style.width = "0%";
            progressBar.style.transition = "width 0.4s ease";

            progress = 40;
            progressBar.style.width = progress + "%";

            stopInterval();
            interval = setInterval(() => {
                if (progress < 90) {
                    progress += 10;
                    progressBar!.style.width = progress + "%";
                }
            }, 400);
        });

        afterNavigate(({ shallow, type }) => {
            if (shallow && type === "goto") return;
            if (!progressBar) return;

            progress = 100;
            progressBar.style.width = "100%";

            stopInterval();

            setTimeout(() => {
                progress = 0;
                progressBar!.style.width = "0%";
            }, 500);
        });
    });

    onDestroy(stopInterval);
</script>

<div
    class="bg-yellow fixed top-0 left-0 z-[9999] h-[3px] w-0 transition-[width] duration-300 ease-linear"
    bind:this={progressBar}
></div>
