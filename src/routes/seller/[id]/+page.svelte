<script lang="ts">
	import { page } from '$app/state';
	import ListingCard from '$lib/components/ListingCard.svelte';
	import { mockSellers, mockListings, mockReviews, categories } from '$lib/data/mock';
	import { getInitials, getInstagramDMLink } from '$lib/utils';

	const seller = $derived(mockSellers.find((s) => s.id === page.params.id));
	const sellerListings = $derived(
		seller ? mockListings.filter((l) => l.seller_id === seller.id) : []
	);
	const activeListings = $derived(sellerListings.filter((l) => l.status === 'active'));
	const soldListings = $derived(sellerListings.filter((l) => l.status === 'sold'));
	const sellerReviews = $derived(
		seller ? mockReviews.filter((r) => r.seller_id === seller.id) : []
	);

	let activeTab: 'active' | 'sold' | 'reviews' = $state('active');
	let following = $state(false);

	const sellerCategories = $derived(
		[...new Set(activeListings.map((l) => l.category))]
	);
	let selectedCategory = $state<string | null>(null);
	let displayedListings = $derived(
		selectedCategory
			? activeListings.filter((l) => l.category === selectedCategory)
			: activeListings
	);

	const memberSince = $derived(
		seller ? new Date(seller.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''
	);
</script>

<svelte:head>
	<title>{seller?.name || 'Seller Not Found'} — Preloved</title>
</svelte:head>

{#if seller}
	<div class="mx-auto max-w-[1440px] px-6 md:px-20 py-8">
		<!-- Profile Hero -->
		<div class="flex flex-col md:flex-row gap-6 items-start mb-10">
			<div class="shrink-0">
				{#if seller.avatar_url}
					<img src={seller.avatar_url} alt={seller.name} class="w-24 h-24 rounded-full object-cover" />
				{:else}
					<div class="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl font-semibold">
						{getInitials(seller.name)}
					</div>
				{/if}
			</div>

			<div class="flex-1 min-w-0">
				<div class="flex items-center gap-2">
					<h1 class="font-serif text-3xl text-text-primary">{seller.name}</h1>
					{#if seller.verified}
						<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" class="text-primary shrink-0"><path d="M12 1l3.22 3.22h4.56v4.56L23 12l-3.22 3.22v4.56h-4.56L12 23l-3.22-3.22H4.22v-4.56L1 12l3.22-3.22V4.22h4.56L12 1zm-1.5 13.56L7.44 11.5l-1.06 1.06 4.12 4.12 8.12-8.12-1.06-1.06-7.06 7.06z"/></svg>
						<span class="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">Verified Seller</span>
					{/if}
				</div>

				<div class="flex items-center gap-2 mt-2 text-sm text-text-secondary">
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
					@{seller.instagram_handle}
					<span class="text-text-tertiary">&middot;</span>
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
					{seller.location}
				</div>

				{#if seller.bio}
					<p class="mt-3 text-sm text-text-secondary leading-relaxed max-w-xl">{seller.bio}</p>
				{/if}

				<!-- Stats -->
				<div class="flex flex-wrap gap-6 mt-5">
					<div>
						<div class="font-serif text-xl font-semibold text-text-primary">{seller.items_sold}</div>
						<div class="text-xs text-text-tertiary">Items Sold</div>
					</div>
					<div>
						<div class="font-serif text-xl font-semibold text-text-primary">{activeListings.length}</div>
						<div class="text-xs text-text-tertiary">Active Listings</div>
					</div>
					<div>
						<div class="font-serif text-xl font-semibold text-text-primary">{seller.followers_count}</div>
						<div class="text-xs text-text-tertiary">Followers</div>
					</div>
					<div>
						<div class="font-serif text-xl font-semibold text-text-primary flex items-center gap-1">
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="text-yellow-500"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
							{seller.rating_avg.toFixed(1)}
						</div>
						<div class="text-xs text-text-tertiary">{seller.rating_count} reviews</div>
					</div>
					<div>
						<div class="font-serif text-xl font-semibold text-text-primary">{memberSince}</div>
						<div class="text-xs text-text-tertiary">Member Since</div>
					</div>
				</div>

				<!-- Actions -->
				<div class="flex gap-3 mt-5">
					<button
						onclick={() => following = !following}
						class="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors {following ? 'bg-primary/10 text-primary border border-primary/30' : 'bg-primary text-white hover:bg-primary-dark'}"
					>
						{following ? 'Following' : 'Follow'}
					</button>
					<a
						href={getInstagramDMLink(seller.instagram_handle)}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-tertiary transition-colors"
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
						Message
					</a>
				</div>
			</div>
		</div>

		<!-- Tabs -->
		<div class="border-b border-border mb-8">
			<div class="flex gap-8">
				<button
					onclick={() => activeTab = 'active'}
					class="pb-3 text-sm font-medium border-b-2 transition-colors {activeTab === 'active' ? 'border-primary text-primary' : 'border-transparent text-text-tertiary hover:text-text-primary'}"
				>
					Active Listings ({activeListings.length})
				</button>
				<button
					onclick={() => activeTab = 'sold'}
					class="pb-3 text-sm font-medium border-b-2 transition-colors {activeTab === 'sold' ? 'border-primary text-primary' : 'border-transparent text-text-tertiary hover:text-text-primary'}"
				>
					Sold ({soldListings.length})
				</button>
				<button
					onclick={() => activeTab = 'reviews'}
					class="pb-3 text-sm font-medium border-b-2 transition-colors {activeTab === 'reviews' ? 'border-primary text-primary' : 'border-transparent text-text-tertiary hover:text-text-primary'}"
				>
					Reviews ({sellerReviews.length})
				</button>
			</div>
		</div>

		<!-- Tab content -->
		{#if activeTab === 'active'}
			{#if sellerCategories.length > 1}
				<div class="flex flex-wrap gap-2 mb-6">
					<button
						onclick={() => selectedCategory = null}
						class="text-xs px-3 py-1.5 rounded-full border transition-colors {!selectedCategory ? 'border-primary bg-primary/10 text-primary' : 'border-border text-text-secondary hover:border-primary/50'}"
					>
						All
					</button>
					{#each sellerCategories as cat}
						<button
							onclick={() => selectedCategory = selectedCategory === cat ? null : cat}
							class="text-xs px-3 py-1.5 rounded-full border transition-colors {selectedCategory === cat ? 'border-primary bg-primary/10 text-primary' : 'border-border text-text-secondary hover:border-primary/50'}"
						>
							{cat}
						</button>
					{/each}
				</div>
			{/if}

			{#if displayedListings.length > 0}
				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
					{#each displayedListings as listing}
						<ListingCard {listing} />
					{/each}
				</div>
			{:else}
				<p class="text-center text-sm text-text-tertiary py-12">No active listings.</p>
			{/if}
		{:else if activeTab === 'sold'}
			{#if soldListings.length > 0}
				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
					{#each soldListings as listing}
						<ListingCard {listing} />
					{/each}
				</div>
			{:else}
				<p class="text-center text-sm text-text-tertiary py-12">No sold items yet.</p>
			{/if}
		{:else if activeTab === 'reviews'}
			{#if sellerReviews.length > 0}
				<div class="space-y-6 max-w-2xl">
					{#each sellerReviews as review}
						<div class="border-b border-border pb-6 last:border-0">
							<div class="flex items-center gap-3 mb-3">
								{#if review.reviewer}
									<div class="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
										{getInitials(review.reviewer.name)}
									</div>
									<div>
										<div class="text-sm font-medium text-text-primary">{review.reviewer.name}</div>
										<div class="flex items-center gap-1">
											{#each Array(5) as _, i}
												<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill={i < review.rating ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2" class={i < review.rating ? 'text-yellow-500' : 'text-border'}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
											{/each}
											<span class="text-xs text-text-tertiary ml-2">{new Date(review.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
										</div>
									</div>
								{/if}
							</div>
							<p class="text-sm text-text-secondary leading-relaxed">{review.comment}</p>
						</div>
					{/each}
				</div>
			{:else}
				<p class="text-center text-sm text-text-tertiary py-12">No reviews yet.</p>
			{/if}
		{/if}
	</div>
{:else}
	<div class="text-center py-32">
		<h1 class="font-serif text-3xl text-text-primary mb-3">Seller Not Found</h1>
		<p class="text-sm text-text-secondary mb-6">This seller profile doesn't exist.</p>
		<a href="/browse" class="inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark transition-colors">
			Browse Items
		</a>
	</div>
{/if}
