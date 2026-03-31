<script lang="ts">
	import type { Listing } from '$lib/types/database';
	import { formatPrice, timeAgo } from '$lib/utils';

	interface Props {
		listing: Listing;
		variant?: 'default' | 'compact';
	}

	let { listing, variant = 'default' }: Props = $props();
</script>

<a href="/item/{listing.id}" class="group block">
	<article class="rounded border border-border bg-background-white overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
		<div class="relative aspect-[4/3] overflow-hidden bg-border/30">
			{#if listing.images[0]}
				<img
					src={listing.images[0]}
					alt={listing.title}
					class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
					loading="lazy"
				/>
			{:else}
				<div class="flex h-full items-center justify-center text-text-tertiary">
					<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
				</div>
			{/if}

			{#if listing.status === 'sold'}
				<div class="absolute inset-0 bg-black/40 flex items-center justify-center">
					<span class="bg-sold text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded">Sold</span>
				</div>
			{/if}
		</div>

		<div class="p-4">
			<div class="flex items-center gap-2 mb-2">
				<span class="text-[11px] font-semibold uppercase tracking-wider text-primary">{listing.category}</span>
				{#if variant === 'default'}
					<span class="text-text-tertiary text-[11px]">&middot;</span>
					<span class="text-[11px] text-text-tertiary">{timeAgo(listing.created_at)}</span>
				{/if}
			</div>

			<h3 class="font-serif text-base leading-snug text-text-primary line-clamp-1">{listing.title}</h3>

			{#if variant === 'default'}
				<p class="mt-1.5 text-xs text-text-secondary line-clamp-2 leading-relaxed">{listing.description}</p>
			{/if}

			<div class="mt-3 flex items-baseline gap-2">
				<span class="font-serif text-lg font-semibold text-text-primary">{formatPrice(listing.price)}</span>
				{#if listing.original_price}
					<span class="text-xs text-text-tertiary line-through">{formatPrice(listing.original_price)}</span>
				{/if}
			</div>

			{#if variant === 'default'}
				<div class="mt-2 flex items-center gap-1.5 text-[11px] text-text-tertiary">
					<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
					{listing.pickup_location}
				</div>
			{/if}
		</div>
	</article>
</a>
