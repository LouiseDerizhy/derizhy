<script lang="ts">
    import type { SearchBarTypeCount } from "#lib/type/data-type.js";

    type SearchBarProps =
        | {
              search: string;
              placeholder: string;
              disableType: true;

              selectedType?: string[];
              types?: SearchBarTypeCount[];
              enableDataAos?: boolean;
          }
        | {
              search: string;
              placeholder: string;
              disableType: false;

              selectedType: string[];
              types: SearchBarTypeCount[];
              enableDataAos?: boolean;
          };

    let {
        search = $bindable(),
        selectedType = $bindable(),
        types,
        placeholder = "Search...",
        disableType = false,
        enableDataAos = true,
    }: SearchBarProps = $props();

    function toggleType(type: string) {
        if (!selectedType) {
            return;
        }

        if (type === "All") {
            selectedType = ["All"];
            return;
        }

        if (!selectedType.includes(type)) {
            selectedType = [...selectedType.filter((t) => t !== "All"), type];
        } else {
            selectedType = selectedType.filter((t) => t !== type);
        }

        if (selectedType.length === 0) {
            selectedType = ["All"];
        }
    }
</script>

<div
    class="text-gray"
    data-aos={enableDataAos ? "fade-up" : ""}
    data-aos-duration={enableDataAos ? 400 : 0}
>
    <div class="relative">
        <span
            class="fa-regular fa-magnifying-glass absolute top-1/2 left-4 -translate-y-1/2"
            aria-hidden="true"
        ></span>
        <input
            type="text"
            {placeholder}
            aria-label={placeholder}
            bind:value={search}
            class="border-gray/20 focus:border-gray placeholder:text-gray/70 w-full rounded-sm border bg-white py-3 pr-12 pl-12 text-base transition-colors duration-300 focus:outline-none"
        />
        {#if search}
            <button
                class="absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 items-center justify-center"
                onclick={() => (search = "")}
                aria-label="Clear search"
                title="Clear search"
            >
                <span class="fa-solid fa-xmark" aria-hidden="true"></span>
            </button>
        {/if}
    </div>

    {#if !disableType && selectedType}
        <div class="mt-4 flex flex-wrap gap-2">
            {#each types as item (item.type)}
                <button
                    class={`flex gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors duration-300 ${
                        selectedType.includes(item.type)
                            ? "bg-yellow border-yellow"
                            : "border-gray/20 hover:border-gray"
                    }`}
                    aria-pressed={selectedType.includes(item.type)}
                    onclick={() => toggleType(item.type)}
                >
                    {item.type}
                    <span class="text-gray/70">{item.count}</span>
                </button>
            {/each}
        </div>
    {/if}
</div>
