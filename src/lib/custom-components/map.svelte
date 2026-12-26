<script lang="ts">
    import { PUBLIC_MAPTILER_KEY } from "$app/env/public";
    import type { SiteLocation } from "#lib/type/data-type.js";
    import type { LngLatLike, Map, Marker, Popup } from "maplibre-gl";
    import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
    import "maplibre-gl/dist/maplibre-gl.css";
    import { onMount, tick } from "svelte";
    import { fly } from "svelte/transition";

    type SiteGroup = { sites: SiteLocation[]; x: number; y: number };
    type SiteMarker = { key: string; sites: SiteLocation[]; marker: Marker };

    // Pins closer than this (in pixels) are shown as one number
    const GROUP_DISTANCE = 36;
    const DEFAULT_CENTER: LngLatLike = [98.7, 3.5];
    const DEFAULT_ZOOM = 6;

    let { locations = [] }: { locations?: SiteLocation[] } = $props();

    let mapContainer: HTMLDivElement;
    let card: HTMLDivElement | undefined = $state();
    let status: "loading" | "ready" | "failed" = $state("loading");
    let selected: SiteLocation | null = $state.raw(null);

    let map: Map | undefined;
    let maplibregl: typeof import("maplibre-gl");
    let tooltip: Popup | undefined;
    let markers: SiteMarker[] = [];
    let groupedZoom: number | null = null;

    function getLngLat({ coordinates }: SiteLocation): [number, number] {
        return [coordinates.longitude, coordinates.latitude];
    }

    // Merges the two closest groups until all of them are far enough apart
    function groupSites(zoom: number): SiteGroup[] {
        const worldSize = 512 * 2 ** zoom;
        const groups: SiteGroup[] = locations.map((site) => {
            const { x, y } = maplibregl.MercatorCoordinate.fromLngLat(
                getLngLat(site),
            );
            return { sites: [site], x, y };
        });

        while (true) {
            let closest = GROUP_DISTANCE / worldSize;
            let pair: [number, number] | null = null;

            for (let i = 0; i < groups.length; i++) {
                for (let j = i + 1; j < groups.length; j++) {
                    const distance = Math.hypot(
                        groups[i].x - groups[j].x,
                        groups[i].y - groups[j].y,
                    );
                    if (distance < closest) {
                        closest = distance;
                        pair = [i, j];
                    }
                }
            }

            if (!pair) return groups;

            const [a, b] = [groups[pair[0]], groups[pair[1]]];
            const total = a.sites.length + b.sites.length;

            groups.splice(pair[1], 1);
            groups[pair[0]] = {
                sites: [...a.sites, ...b.sites],
                x: (a.x * a.sites.length + b.x * b.sites.length) / total,
                y: (a.y * a.sites.length + b.y * b.sites.length) / total,
            };
        }
    }

    function createMarkerElement(sites: SiteLocation[]) {
        const element = document.createElement("button");
        const visual = document.createElement("span");
        const isGroup = sites.length > 1;

        element.type = "button";
        element.className =
            "group flex h-9 w-9 cursor-pointer items-center justify-center rounded-full";
        visual.className = `marker-visual border-2 border-white bg-yellow text-gray flex items-center justify-center rounded-full transition-colors duration-300 group-hover:bg-gray group-hover:text-yellow ${
            isGroup ? "h-9 w-9 text-sm font-semibold" : "h-7 w-7 text-xs"
        }`;

        if (isGroup) {
            element.setAttribute(
                "aria-label",
                `Zoom in on ${sites.length} places`,
            );
            visual.textContent = String(sites.length);
            element.addEventListener("click", () => zoomToSites(sites));
        } else {
            const [site] = sites;

            element.setAttribute("aria-label", `View ${site.title}`);
            visual.innerHTML = '<span class="fa-solid fa-location-dot"></span>';
            element.addEventListener("click", () => selectSite(site));
            element.addEventListener("mouseenter", () => showTooltip(site));
            element.addEventListener("mouseleave", hideTooltip);
            element.addEventListener("focus", () => {
                if (element.matches(":focus-visible")) showTooltip(site);
            });
            element.addEventListener("blur", hideTooltip);
        }

        element.append(visual);

        return element;
    }

    function updateMarkers() {
        if (!map) return;

        // Regroup every half zoom level, not on every animation frame
        const zoom = Math.floor(map.getZoom() * 2) / 2;
        if (zoom === groupedZoom) return;
        groupedZoom = zoom;

        const previous = markers;

        markers = groupSites(zoom).map(({ sites, x, y }) => {
            const key = sites.map((site) => site.id).join();
            const existing = previous.find((item) => item.key === key);
            if (existing) return existing;

            const marker = new maplibregl.Marker({
                element: createMarkerElement(sites),
            })
                .setLngLat(new maplibregl.MercatorCoordinate(x, y).toLngLat())
                .addTo(map!);

            return { key, sites, marker };
        });

        previous
            .filter((item) => !markers.includes(item))
            .forEach((item) => item.marker.remove());

        hideTooltip();
        highlightSelected();
    }

    function highlightSelected() {
        markers.forEach(({ sites, marker }) => {
            const element = marker.getElement();
            const isSelected = sites.some((site) => site.id === selected?.id);
            const visual = element.querySelector(".marker-visual");

            element.style.zIndex = isSelected ? "1" : "";
            visual?.classList.toggle("bg-yellow", !isSelected);
            visual?.classList.toggle("text-gray", !isSelected);
            visual?.classList.toggle("bg-gray", isSelected);
            visual?.classList.toggle("text-yellow", isSelected);
        });
    }

    function showTooltip(site: SiteLocation) {
        if (!map || site.id === selected?.id) return;

        hideTooltip();
        tooltip = new maplibregl.Popup({
            className: "site-tooltip",
            closeButton: false,
            closeOnClick: false,
            focusAfterOpen: false,
            offset: 18,
        })
            .setLngLat(getLngLat(site))
            .setText(site.title)
            .addTo(map);
    }

    function hideTooltip() {
        tooltip?.remove();
        tooltip = undefined;
    }

    async function selectSite(site: SiteLocation) {
        if (!map) return;

        selected = site;
        hideTooltip();
        highlightSelected();
        collapseAttribution();

        await tick();

        // On small maps the card covers the bottom, so the pin moves to the
        // middle of what is left between the card and the button at the top
        const isSmall = mapContainer.clientWidth < 640;
        const offsetY = isSmall && card ? -card.offsetHeight / 2 : 0;

        map.flyTo({
            center: getLngLat(site),
            zoom: Math.max(map.getZoom(), 9),
            offset: [0, offsetY],
            speed: 1.2,
        });
    }

    function closeCard() {
        selected = null;
        highlightSelected();
    }

    function zoomToSites(sites: SiteLocation[], maxZoom = 15) {
        if (!map || !sites.length) return;

        const bounds = new maplibregl.LngLatBounds();
        sites.forEach((site) => bounds.extend(getLngLat(site)));

        closeCard();
        map.fitBounds(bounds, {
            padding: { top: 80, bottom: 60, left: 50, right: 50 },
            maxZoom,
            duration: 1000,
        });
    }

    // MapLibre does the same as soon as the map is dragged
    function collapseAttribution() {
        const attribution = mapContainer.querySelector(
            ".maplibregl-ctrl-attrib",
        );
        attribution?.classList.remove("maplibregl-compact-show");
        attribution?.removeAttribute("open");
    }

    function formatDate(date: string) {
        const parsed = new Date(`${date}T00:00:00`);
        if (Number.isNaN(parsed.getTime())) return date;

        const day = parsed.getDate();
        const rule = new Intl.PluralRules("en", { type: "ordinal" }).select(
            day,
        );
        const suffix = { one: "st", two: "nd", few: "rd" }[rule as string];
        const month = parsed.toLocaleString("en-GB", { month: "long" });

        return `${day}${suffix ?? "th"} ${month} ${parsed.getFullYear()}`;
    }

    function handleKeydown(event: KeyboardEvent) {
        if (event.key === "Escape" && selected) closeCard();
    }

    async function createMap() {
        maplibregl = await import("maplibre-gl");
        maplibregl.setWorkerUrl(workerUrl);

        const newMap = new maplibregl.Map({
            container: mapContainer,
            style: `https://api.maptiler.com/maps/dataviz-light/style.json?key=${PUBLIC_MAPTILER_KEY}`,
            center: DEFAULT_CENTER,
            zoom: DEFAULT_ZOOM,
            cooperativeGestures: true,
            dragRotate: false,
            touchPitch: false,
            attributionControl: { compact: true },
        });

        newMap.touchZoomRotate.disableRotation();
        newMap.keyboard.disableRotation();
        newMap.addControl(
            new maplibregl.NavigationControl({ showCompass: false }),
            "top-right",
        );

        newMap.on("error", () => {
            if (status === "loading") status = "failed";
        });
        newMap.on("load", () => {
            status = "ready";
            updateMarkers();
            zoomToSites(locations, 10);
        });
        newMap.on("zoom", updateMarkers);

        return newMap;
    }

    onMount(() => {
        let destroyed = false;

        createMap()
            .then((newMap) => {
                if (destroyed) newMap.remove();
                else map = newMap;
            })
            .catch(() => (status = "failed"));

        return () => {
            destroyed = true;
            map?.remove();
        };
    });
</script>

<svelte:window onkeydown={handleKeydown} />

<div
    class="border-gray/15 text-gray relative h-[560px] w-full overflow-hidden rounded-sm border md:h-[640px]"
>
    <div bind:this={mapContainer} class="absolute inset-0 h-full w-full"></div>

    {#if status !== "ready"}
        <div
            class="absolute inset-0 z-10 flex items-center justify-center bg-white p-6 text-center"
            role="status"
        >
            <p class="text-gray/70 max-w-80">
                {status === "loading"
                    ? "Loading map..."
                    : "The map couldn't be loaded. You can still find every site in the list below."}
            </p>
        </div>
    {:else}
        <button
            type="button"
            class="bg-gray hover:bg-lightgray absolute top-3 left-3 z-10 flex items-center gap-2 rounded-sm px-4 py-2.5 text-sm text-white transition-colors duration-300"
            onclick={() => zoomToSites(locations, 10)}
        >
            <span class="fa-regular fa-location-crosshairs" aria-hidden="true"
            ></span>
            Show All Places
        </button>
    {/if}

    {#if selected}
        <div
            bind:this={card}
            transition:fly={{ y: 20, duration: 300 }}
            class="border-gray/15 absolute inset-x-3 bottom-12 z-10 rounded-sm border bg-white p-4 sm:right-auto sm:bottom-3 sm:w-88"
            role="region"
            aria-label="Site details"
        >
            <button
                type="button"
                aria-label="Close site details"
                class="hover:text-maroon absolute top-1 right-1 flex h-10 w-10 items-center justify-center transition-colors duration-300"
                onclick={closeCard}
            >
                <span class="fa-regular fa-xmark" aria-hidden="true"></span>
            </button>

            <div class="flex gap-3 sm:gap-4">
                <img
                    src={selected.pic}
                    alt=""
                    class="bg-lightgray h-22 w-18 shrink-0 rounded-sm object-cover sm:h-28 sm:w-[92px]"
                />
                <div class="min-w-0 pr-6">
                    <h4
                        class="line-clamp-3 text-sm leading-snug font-semibold sm:text-base"
                        title={selected.title}
                    >
                        {selected.title}
                    </h4>
                    <p class="text-gray/70 mt-1 text-sm">{selected.location}</p>
                    <p class="text-gray/70 text-sm">
                        {formatDate(selected.date)}
                    </p>
                </div>
            </div>

            <div class="mt-4 flex gap-2 text-center text-sm">
                <a
                    href={selected.link}
                    class="bg-gray hover:bg-lightgray flex-1 rounded-sm border border-transparent px-1 py-2.5 whitespace-nowrap text-white transition-colors duration-300"
                >
                    Read More
                </a>
                <a
                    href={selected.locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="border-gray/20 hover:border-gray flex-1 rounded-sm border px-1 py-2.5 whitespace-nowrap transition-colors duration-300"
                >
                    Google Maps
                </a>
            </div>
        </div>
    {/if}
</div>

<style>
    :global(.site-tooltip .maplibregl-popup-content) {
        padding: 6px 10px;
        border-radius: 4px;
        background: var(--color-gray);
        color: white;
        font-size: 13px;
        box-shadow: none;
        pointer-events: none;
    }

    :global(.site-tooltip .maplibregl-popup-tip) {
        display: none;
    }

    :global(.maplibregl-ctrl-group:not(:empty)) {
        border-radius: 4px;
        box-shadow: 0 0 0 1px color-mix(in srgb, var(--color-gray) 20%, white);
    }
</style>
