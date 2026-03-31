<script lang="ts">
	import ListingCard from '$lib/components/ListingCard.svelte';
	import { mockListings, categories } from '$lib/data/mock';

	const activeListings = mockListings.filter((l) => l.status === 'active');
	const staffPicks = activeListings.slice(0, 4);
	const recentListings = activeListings.slice(0, 8);

	const stats = [
		{ value: `${mockListings.length}+`, label: 'Items Listed' },
		{ value: `${categories.length}`, label: 'Categories' },
		{ value: '4', label: 'Trusted Sellers' }
	];

	const steps = [
		{
			num: '01',
			title: 'Browse & Discover',
			desc: 'Explore curated listings across 15 categories. Filter by neighborhood, price, and condition to find exactly what you need.'
		},
		{
			num: '02',
			title: 'Chat & Negotiate',
			desc: 'Message sellers directly on Instagram. Discuss details, negotiate prices, and arrange pickup — all through a platform you trust.'
		},
		{
			num: '03',
			title: 'Meet & Collect',
			desc: 'Meet locally in Jakarta to inspect and collect your find. No shipping hassles, no payment middlemen — just a direct, honest exchange.'
		}
	];
</script>

<svelte:head>
	<title>Preloved — Jakarta's Curated Secondhand Marketplace</title>
	<meta name="description" content="Discover quality preloved items from trusted sellers across Jakarta. Furniture, electronics, vintage, and more." />
</svelte:head>

<!-- Hero -->
<section class="relative overflow-hidden bg-cta-dark text-white">
	<div class="absolute inset-0 opacity-10">
		<div class="absolute inset-0 bg-gradient-to-br from-primary/40 to-transparent"></div>
	</div>
	<div class="relative mx-auto max-w-[1440px] px-6 md:px-20 py-20 md:py-32">
		<div class="max-w-2xl">
			<p class="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 mb-4">Jakarta's Curated Marketplace</p>
			<h1 class="font-serif text-4xl md:text-6xl leading-[1.1] tracking-tight">
				Preloved things,<br />
				<span class="italic text-white/70">new stories.</span>
			</h1>
			<p class="mt-6 text-base md:text-lg text-white/60 leading-relaxed max-w-lg">
				A design-conscious marketplace for quality secondhand items. Trusted sellers, curated finds, across every neighborhood in Jakarta.
			</p>
			<div class="mt-8 flex flex-wrap gap-4">
				<a href="/browse" class="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-dark hover:shadow-lg">
					Start Browsing
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
				</a>
				<a href="/sell" class="inline-flex items-center rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-white/80 transition-all hover:bg-white/10 hover:text-white">
					List an Item
				</a>
			</div>
		</div>

		<div class="mt-14 grid grid-cols-3 gap-8 max-w-md">
			{#each stats as stat}
				<div>
					<div class="font-serif text-3xl font-semibold">{stat.value}</div>
					<div class="text-xs text-white/40 mt-1 uppercase tracking-wider">{stat.label}</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Staff Picks -->
<section class="mx-auto max-w-[1440px] px-6 md:px-20 py-16">
	<div class="flex items-end justify-between mb-8">
		<div>
			<p class="text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-2">Curated Selection</p>
			<h2 class="font-serif text-2xl md:text-3xl text-text-primary">Staff Picks</h2>
		</div>
		<a href="/browse" class="text-sm font-medium text-primary hover:text-primary-dark transition-colors hidden md:block">
			View All &rarr;
		</a>
	</div>
	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
		{#each staffPicks as listing}
			<ListingCard {listing} />
		{/each}
	</div>
</section>

<div class="mx-auto max-w-[1440px] px-6 md:px-20">
	<hr class="border-border" />
</div>

<!-- Recent Listings -->
<section class="mx-auto max-w-[1440px] px-6 md:px-20 py-16">
	<div class="flex items-end justify-between mb-8">
		<div>
			<p class="text-xs font-semibold uppercase tracking-[0.15em] text-text-tertiary mb-2">Just Listed</p>
			<h2 class="font-serif text-2xl md:text-3xl text-text-primary">Recent Listings</h2>
		</div>
		<a href="/browse" class="text-sm font-medium text-primary hover:text-primary-dark transition-colors hidden md:block">
			Browse All &rarr;
		</a>
	</div>
	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
		{#each recentListings as listing}
			<ListingCard {listing} />
		{/each}
	</div>
	<div class="mt-8 text-center md:hidden">
		<a href="/browse" class="text-sm font-medium text-primary">Browse All Listings &rarr;</a>
	</div>
</section>

<div class="mx-auto max-w-[1440px] px-6 md:px-20">
	<hr class="border-border" />
</div>

<!-- How It Works -->
<section class="mx-auto max-w-[1440px] px-6 md:px-20 py-16">
	<div class="text-center mb-12">
		<p class="text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-2">Simple & Direct</p>
		<h2 class="font-serif text-2xl md:text-3xl text-text-primary">How It Works</h2>
	</div>
	<div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
		{#each steps as step}
			<div class="text-center md:text-left">
				<div class="text-3xl font-serif text-border mb-4">{step.num}</div>
				<h3 class="text-base font-semibold text-text-primary mb-2">{step.title}</h3>
				<p class="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
			</div>
		{/each}
	</div>
</section>

<!-- CTA Banner -->
<section class="mx-auto max-w-[1440px] px-6 md:px-20 pb-16">
	<div class="bg-cta-dark rounded-xl px-8 md:px-16 py-14 text-center">
		<h2 class="font-serif text-2xl md:text-3xl text-white mb-3">Ready to find your next treasure?</h2>
		<p class="text-white/50 text-sm max-w-md mx-auto mb-8">
			Join Jakarta's most curated secondhand marketplace. Sell what you no longer need, discover what someone else has loved.
		</p>
		<div class="flex flex-wrap justify-center gap-4">
			<a href="/browse" class="inline-flex items-center rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white hover:bg-primary-dark transition-colors">
				Start Browsing
			</a>
			<a href="/sell" class="inline-flex items-center rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors">
				List an Item
			</a>
		</div>
	</div>
</section>
