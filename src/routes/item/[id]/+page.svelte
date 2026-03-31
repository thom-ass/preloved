<script lang="ts">
	import { page } from '$app/state';
	import ListingCard from '$lib/components/ListingCard.svelte';
	import SellerCard from '$lib/components/SellerCard.svelte';
	import { mockListings } from '$lib/data/mock';
	import { formatPrice, timeAgo, getInstagramDMLink } from '$lib/utils';

	const listing = $derived(mockListings.find((l) => l.id === page.params.id));
	const similarItems = $derived(
		listing
			? mockListings.filter((l) => l.category === listing.category && l.id !== listing.id && l.status === 'active').slice(0, 4)
			: []
	);

	let selectedImageIndex = $state(0);
	let saved = $state(false);
</script>

<svelte:head>
	<title>{listing?.title || 'Item Not Found'} — Preloved</title>
</svelte:head>

{#if listing}
	<div class="mx-auto max-w-[1440px] px-6 md:px-20 py-8">
		<!-- Breadcrumb -->
		<nav class="flex items-center gap-2 text-xs text-text-tertiary mb-6">
			<a href="/" class="hover:text-text-primary transition-colors">Home</a>
			<span>/</span>
			<a href="/browse?category={listing.category}" class="hover:text-text-primary transition-colors">{listing.category}</a>
			<span>/</span>
			<span class="text-text-secondary truncate">{listing.title}</span>
		</nav>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
			<!-- Image Gallery -->
			<div>
				<div class="aspect-[4/3] rounded-lg overflow-hidden bg-border/30 mb-3">
					{#if listing.images[selectedImageIndex]}
						<img
							src={listing.images[selectedImageIndex]}
							alt="{listing.title} - Image {selectedImageIndex + 1}"
							class="h-full w-full object-cover"
						/>
					{/if}
				</div>
				{#if listing.images.length > 1}
					<div class="grid grid-cols-4 gap-2">
						{#each listing.images as image, i}
							<button
								onclick={() => selectedImageIndex = i}
								class="aspect-[4/3] rounded overflow-hidden border-2 transition-colors {i === selectedImageIndex ? 'border-primary' : 'border-transparent hover:border-border'}"
							>
								<img src={image} alt="{listing.title} thumbnail {i + 1}" class="h-full w-full object-cover" loading="lazy" />
							</button>
						{/each}
					</div>
				{/if}
			</div>

			<!-- Product Info -->
			<div>
				<span class="inline-block text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full">
					{listing.category}
				</span>

				<h1 class="font-serif text-3xl md:text-4xl text-text-primary mt-3 leading-tight">
					{listing.title}
				</h1>

				<div class="flex items-baseline gap-3 mt-4">
					<span class="font-serif text-3xl font-semibold text-text-primary">{formatPrice(listing.price)}</span>
					{#if listing.original_price}
						<span class="text-base text-text-tertiary line-through">{formatPrice(listing.original_price)}</span>
					{/if}
				</div>

				<!-- Info pills -->
				<div class="flex flex-wrap gap-2 mt-5">
					<span class="inline-flex items-center gap-1.5 text-xs text-text-secondary bg-border/40 px-3 py-1.5 rounded-full">
						<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
						{listing.pickup_location}
					</span>
					<span class="inline-flex items-center gap-1.5 text-xs text-text-secondary bg-border/40 px-3 py-1.5 rounded-full">
						{listing.condition}
					</span>
					<span class="inline-flex items-center gap-1.5 text-xs text-text-secondary bg-border/40 px-3 py-1.5 rounded-full">
						<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
						{timeAgo(listing.created_at)}
					</span>
					<span class="inline-flex items-center gap-1.5 text-xs text-text-secondary bg-border/40 px-3 py-1.5 rounded-full">
						<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
						{listing.delivery_option}
					</span>
				</div>

				<!-- CTA -->
				<a
					href={getInstagramDMLink(listing.instagram_handle)}
					target="_blank"
					rel="noopener noreferrer"
					class="mt-6 w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
				>
					<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
					Message on Instagram
				</a>

				<!-- Secondary actions -->
				<div class="flex gap-3 mt-3">
					<button
						onclick={() => saved = !saved}
						class="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors {saved ? 'text-primary bg-primary/5 border-primary/30' : 'text-text-secondary hover:text-text-primary hover:border-text-tertiary'}"
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
						{saved ? 'Saved' : 'Save'}
					</button>
					<button
						class="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-tertiary transition-colors"
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
						Share
					</button>
				</div>

				<!-- Seller card -->
				{#if listing.seller}
					<div class="mt-6">
						<SellerCard seller={listing.seller} />
					</div>
				{/if}

				<!-- Description -->
				<div class="mt-8 pt-6 border-t border-border">
					<h3 class="text-sm font-semibold text-text-primary mb-3">Description</h3>
					<p class="text-sm text-text-secondary leading-relaxed whitespace-pre-line">{listing.description}</p>
				</div>

				<!-- Details table -->
				<div class="mt-6 pt-6 border-t border-border">
					<h3 class="text-sm font-semibold text-text-primary mb-3">Details</h3>
					<dl class="grid grid-cols-2 gap-x-4 gap-y-3">
						<div>
							<dt class="text-xs text-text-tertiary">Condition</dt>
							<dd class="text-sm text-text-primary">{listing.condition}</dd>
						</div>
						<div>
							<dt class="text-xs text-text-tertiary">Location</dt>
							<dd class="text-sm text-text-primary">{listing.pickup_location}</dd>
						</div>
						<div>
							<dt class="text-xs text-text-tertiary">Delivery</dt>
							<dd class="text-sm text-text-primary">{listing.delivery_option}</dd>
						</div>
						<div>
							<dt class="text-xs text-text-tertiary">Price negotiable</dt>
							<dd class="text-sm text-text-primary">{listing.negotiable ? 'Yes' : 'No'}</dd>
						</div>
						<div>
							<dt class="text-xs text-text-tertiary">Listed</dt>
							<dd class="text-sm text-text-primary">{timeAgo(listing.created_at)}</dd>
						</div>
						<div>
							<dt class="text-xs text-text-tertiary">Category</dt>
							<dd class="text-sm text-text-primary">{listing.category}</dd>
						</div>
					</dl>
				</div>
			</div>
		</div>

		<!-- Similar Items -->
		{#if similarItems.length > 0}
			<section class="mt-16 pt-10 border-t border-border">
				<div class="flex items-end justify-between mb-8">
					<div>
						<p class="text-xs font-semibold uppercase tracking-[0.15em] text-text-tertiary mb-2">More Like This</p>
						<h2 class="font-serif text-2xl text-text-primary">Similar Items</h2>
					</div>
					<a href="/browse?category={listing.category}" class="text-sm font-medium text-primary hover:text-primary-dark transition-colors hidden md:block">
						View All {listing.category} &rarr;
					</a>
				</div>
				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
					{#each similarItems as item}
						<ListingCard listing={item} />
					{/each}
				</div>
			</section>
		{/if}
	</div>
{:else}
	<div class="text-center py-32">
		<h1 class="font-serif text-3xl text-text-primary mb-3">Item Not Found</h1>
		<p class="text-sm text-text-secondary mb-6">This listing may have been removed or doesn't exist.</p>
		<a href="/browse" class="inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark transition-colors">
			Browse Items
		</a>
	</div>
{/if}
