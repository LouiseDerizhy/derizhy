<script lang="ts">
    type SkillBadgeProps = {
        name: string;
    };

    let { name }: SkillBadgeProps = $props();
</script>

<span class="border-gray/20 rounded-full border px-3 py-1 text-xs">
    {name}
</span>
