<script lang="ts">
	import type { Profile } from '$lib/types/database';
	import { getInitials } from '$lib/utils';

	interface Props {
		seller: Profile;
		compact?: boolean;
	}

	let { seller, compact = false }: Props = $props();
</script>

<div class="flex items-center gap-3 {compact ? '' : 'p-4 rounded-lg border border-border bg-background-white'}">
	<a href="/seller/{seller.id}" class="shrink-0">
		{#if seller.avatar_url}
			<img src={seller.avatar_url} alt={seller.name} class="w-10 h-10 rounded-full object-cover" />
		{:else}
			<div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold">
				{getInitials(seller.name)}
			</div>
		{/if}
	</a>

	<div class="min-w-0 flex-1">
		<div class="flex items-center gap-1.5">
			<a href="/seller/{seller.id}" class="text-sm font-semibold text-text-primary hover:text-primary transition-colors truncate">
				{seller.name}
			</a>
			{#if seller.verified}
				<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" class="text-primary shrink-0"><path d="M12 1l3.22 3.22h4.56v4.56L23 12l-3.22 3.22v4.56h-4.56L12 23l-3.22-3.22H4.22v-4.56L1 12l3.22-3.22V4.22h4.56L12 1zm-1.5 13.56L7.44 11.5l-1.06 1.06 4.12 4.12 8.12-8.12-1.06-1.06-7.06 7.06z"/></svg>
			{/if}
		</div>
		<div class="flex items-center gap-3 text-xs text-text-tertiary mt-0.5">
			<span>{seller.items_sold} sold</span>
			<span>&middot;</span>
			<span>{seller.followers_count} followers</span>
			{#if !compact}
				<span>&middot;</span>
				<span class="flex items-center gap-0.5">
					<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor" class="text-yellow-500"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
					{seller.rating_avg.toFixed(1)}
				</span>
			{/if}
		</div>
	</div>

	{#if !compact}
		<a
			href="/seller/{seller.id}"
			class="shrink-0 text-xs font-medium text-primary hover:text-primary-dark transition-colors"
		>
			View Profile
		</a>
	{/if}
</div>
