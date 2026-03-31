<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import ListingCard from '$lib/components/ListingCard.svelte';
	import { mockListings, categories, conditions, neighborhoods } from '$lib/data/mock';
	import { formatPrice } from '$lib/utils';
	import type { Category, Condition } from '$lib/types/database';

	let selectedCategory = $derived(page.url.searchParams.get('category') as Category | null);
	let selectedCondition = $derived(page.url.searchParams.get('condition') as Condition | null);
	let selectedNeighborhood = $derived(page.url.searchParams.get('neighborhood'));
	let sortBy = $derived(page.url.searchParams.get('sort') || 'recent');
	let minPrice = $derived(page.url.searchParams.get('minPrice'));
	let maxPrice = $derived(page.url.searchParams.get('maxPrice'));

	let showMobileFilters = $state(false);

	const priceChips = [
		{ label: 'Under Rp 1M', min: '0', max: '1000000' },
		{ label: 'Rp 1-5M', min: '1000000', max: '5000000' },
		{ label: 'Rp 5-15M', min: '5000000', max: '15000000' },
		{ label: 'Over Rp 15M', min: '15000000', max: '' }
	];

	function updateFilter(key: string, value: string | null) {
		const url = new URL(page.url);
		if (value) {
			url.searchParams.set(key, value);
		} else {
			url.searchParams.delete(key);
		}
		goto(url.toString(), { replaceState: true, keepFocus: true });
	}

	function clearFilters() {
		goto('/browse', { replaceState: true });
	}

	function setPriceRange(min: string, max: string) {
		const url = new URL(page.url);
		if (min) url.searchParams.set('minPrice', min);
		else url.searchParams.delete('minPrice');
		if (max) url.searchParams.set('maxPrice', max);
		else url.searchParams.delete('maxPrice');
		goto(url.toString(), { replaceState: true, keepFocus: true });
	}

	const activeListings = mockListings.filter((l) => l.status === 'active');

	let filteredListings = $derived.by(() => {
		let result = [...activeListings];

		if (selectedCategory) result = result.filter((l) => l.category === selectedCategory);
		if (selectedCondition) result = result.filter((l) => l.condition === selectedCondition);
		if (selectedNeighborhood) result = result.filter((l) => l.pickup_location === selectedNeighborhood);
		if (minPrice) result = result.filter((l) => l.price >= parseInt(minPrice!));
		if (maxPrice) result = result.filter((l) => l.price <= parseInt(maxPrice!));

		if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
		else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
		else result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

		return result;
	});

	let hasActiveFilters = $derived(
		selectedCategory || selectedCondition || selectedNeighborhood || minPrice || maxPrice
	);
</script>

<svelte:head>
	<title>Browse {selectedCategory || 'All Items'} — Preloved</title>
</svelte:head>

<div class="mx-auto max-w-[1440px] px-6 md:px-20 py-8">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="font-serif text-3xl text-text-primary">
			{selectedCategory || 'All Items'}
		</h1>
		<p class="text-sm text-text-secondary mt-1">{filteredListings.length} items available</p>
	</div>

	<!-- Active filters bar -->
	{#if hasActiveFilters}
		<div class="flex flex-wrap items-center gap-2 mb-6">
			<span class="text-xs text-text-tertiary">Active filters:</span>
			{#if selectedCategory}
				<button onclick={() => updateFilter('category', null)} class="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary text-xs font-medium px-3 py-1 hover:bg-primary/20 transition-colors">
					{selectedCategory}
					<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
				</button>
			{/if}
			{#if selectedCondition}
				<button onclick={() => updateFilter('condition', null)} class="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary text-xs font-medium px-3 py-1 hover:bg-primary/20 transition-colors">
					{selectedCondition}
					<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
				</button>
			{/if}
			{#if selectedNeighborhood}
				<button onclick={() => updateFilter('neighborhood', null)} class="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary text-xs font-medium px-3 py-1 hover:bg-primary/20 transition-colors">
					{selectedNeighborhood}
					<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
				</button>
			{/if}
			{#if minPrice || maxPrice}
				<button onclick={() => setPriceRange('', '')} class="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary text-xs font-medium px-3 py-1 hover:bg-primary/20 transition-colors">
					{minPrice ? formatPrice(parseInt(minPrice)) : 'Rp 0'} – {maxPrice ? formatPrice(parseInt(maxPrice)) : '∞'}
					<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
				</button>
			{/if}
			<button onclick={clearFilters} class="text-xs text-text-tertiary hover:text-text-primary transition-colors underline">
				Clear all
			</button>
		</div>
	{/if}

	<div class="flex gap-8">
		<!-- Mobile filter toggle -->
		<button
			onclick={() => showMobileFilters = !showMobileFilters}
			class="md:hidden fixed bottom-6 right-6 z-40 bg-primary text-white rounded-full px-5 py-3 text-sm font-medium shadow-lg"
		>
			<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline mr-1"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
			Filters
		</button>

		<!-- Sidebar filters -->
		<aside role="dialog" aria-label="Filters" class="
			{showMobileFilters ? 'fixed inset-0 z-50 bg-black/40 flex items-end md:items-start' : 'hidden'}
			md:block md:static md:bg-transparent md:w-56 md:shrink-0
		" onclick={() => showMobileFilters = false}>
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				class="
					{showMobileFilters ? 'w-full max-h-[80vh] overflow-y-auto rounded-t-2xl md:rounded-none' : ''}
					bg-background-white md:bg-transparent p-6 md:p-0 space-y-6
				"
				onclick={(e) => e.stopPropagation()}
			>
				{#if showMobileFilters}
					<div class="flex items-center justify-between md:hidden">
						<h3 class="font-semibold text-text-primary">Filters</h3>
						<button onclick={() => showMobileFilters = false} aria-label="Close filters" class="text-text-tertiary">
							<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
						</button>
					</div>
				{/if}

				<!-- Category -->
				<div>
					<h4 class="text-xs font-semibold uppercase tracking-wider text-text-tertiary mb-3">Category</h4>
					<div class="space-y-1">
						{#each categories as cat}
							<button
								onclick={() => updateFilter('category', selectedCategory === cat ? null : cat)}
								class="block w-full text-left text-sm py-1.5 px-2 rounded transition-colors {selectedCategory === cat ? 'bg-primary/10 text-primary font-medium' : 'text-text-secondary hover:text-text-primary hover:bg-border/30'}"
							>
								{cat}
							</button>
						{/each}
					</div>
				</div>

				<!-- Price -->
				<div>
					<h4 class="text-xs font-semibold uppercase tracking-wider text-text-tertiary mb-3">Price Range</h4>
					<div class="flex flex-wrap gap-2">
						{#each priceChips as chip}
							<button
								onclick={() => setPriceRange(chip.min, chip.max)}
								class="text-xs px-3 py-1.5 rounded-full border transition-colors {minPrice === chip.min && maxPrice === chip.max ? 'border-primary bg-primary/10 text-primary' : 'border-border text-text-secondary hover:border-primary/50'}"
							>
								{chip.label}
							</button>
						{/each}
					</div>
				</div>

				<!-- Condition -->
				<div>
					<h4 class="text-xs font-semibold uppercase tracking-wider text-text-tertiary mb-3">Condition</h4>
					<div class="flex flex-wrap gap-2">
						{#each conditions as cond}
							<button
								onclick={() => updateFilter('condition', selectedCondition === cond ? null : cond)}
								class="text-xs px-3 py-1.5 rounded-full border transition-colors {selectedCondition === cond ? 'border-primary bg-primary/10 text-primary' : 'border-border text-text-secondary hover:border-primary/50'}"
							>
								{cond}
							</button>
						{/each}
					</div>
				</div>

				<!-- Neighborhood -->
				<div>
					<h4 class="text-xs font-semibold uppercase tracking-wider text-text-tertiary mb-3">Neighborhood</h4>
					<div class="space-y-1 max-h-48 overflow-y-auto">
						{#each neighborhoods as hood}
							<button
								onclick={() => updateFilter('neighborhood', selectedNeighborhood === hood ? null : hood)}
								class="block w-full text-left text-sm py-1.5 px-2 rounded transition-colors {selectedNeighborhood === hood ? 'bg-primary/10 text-primary font-medium' : 'text-text-secondary hover:text-text-primary hover:bg-border/30'}"
							>
								{hood}
							</button>
						{/each}
					</div>
				</div>
			</div>
		</aside>

		<!-- Listing grid -->
		<div class="flex-1 min-w-0">
			<!-- Sort bar -->
			<div class="flex items-center justify-between mb-6">
				<p class="text-sm text-text-tertiary">{filteredListings.length} results</p>
				<select
					value={sortBy}
					onchange={(e) => updateFilter('sort', (e.target as HTMLSelectElement).value)}
					class="text-sm border border-border rounded-lg px-3 py-2 bg-background-white text-text-primary focus:outline-none focus:ring-1 focus:ring-primary"
				>
					<option value="recent">Most Recent</option>
					<option value="price-asc">Price: Low to High</option>
					<option value="price-desc">Price: High to Low</option>
				</select>
			</div>

			{#if filteredListings.length === 0}
				<div class="text-center py-20">
					<p class="text-text-tertiary text-sm">No items found matching your filters.</p>
					<button onclick={clearFilters} class="mt-3 text-sm text-primary hover:text-primary-dark transition-colors">
						Clear all filters
					</button>
				</div>
			{:else}
				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
					{#each filteredListings as listing}
						<ListingCard {listing} />
					{/each}
				</div>
			{/if}
		</div>
	</div>
</div>
