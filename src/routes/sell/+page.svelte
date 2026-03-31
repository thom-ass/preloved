<script lang="ts">
	import { categories, conditions, deliveryOptions, neighborhoods } from '$lib/data/mock';
	import { formatPrice } from '$lib/utils';
	import type { Category, Condition, DeliveryOption } from '$lib/types/database';

	let title = $state('');
	let description = $state('');
	let category = $state<Category | ''>('');
	let condition = $state<Condition | ''>('');
	let price = $state('');
	let originalPrice = $state('');
	let negotiable = $state(false);
	let pickupLocation = $state('');
	let deliveryOption = $state<DeliveryOption | ''>('');
	let instagramHandle = $state('');
	let images = $state<string[]>([]);
	let dragOver = $state(false);
	let submitted = $state(false);

	function handleImageUpload(e: Event) {
		const input = e.target as HTMLInputElement;
		if (input.files) {
			const newImages = Array.from(input.files).map((f) => URL.createObjectURL(f));
			images = [...images, ...newImages].slice(0, 8);
		}
	}

	function removeImage(index: number) {
		images = images.filter((_, i) => i !== index);
	}

	function handleSubmit(e: Event) {
		e.preventDefault();
		submitted = true;
	}
</script>

<svelte:head>
	<title>List an Item — Preloved</title>
</svelte:head>

<div class="mx-auto max-w-[1440px] px-6 md:px-20 py-8">
	<div class="max-w-2xl mx-auto">
		<h1 class="font-serif text-3xl text-text-primary mb-2">List an Item</h1>
		<p class="text-sm text-text-secondary mb-8">Create a listing for your preloved item. Be descriptive — great listings sell faster.</p>

		{#if submitted}
			<div class="text-center py-16 border border-border rounded-xl bg-background-white">
				<div class="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
					<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
				</div>
				<h2 class="font-serif text-2xl text-text-primary mb-2">Listing Created!</h2>
				<p class="text-sm text-text-secondary mb-6">Your item is now live on Preloved.</p>
				<div class="flex justify-center gap-3">
					<a href="/browse" class="inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark transition-colors">
						View Listings
					</a>
					<button onclick={() => { submitted = false; title = ''; description = ''; category = ''; condition = ''; price = ''; originalPrice = ''; negotiable = false; pickupLocation = ''; deliveryOption = ''; instagramHandle = ''; images = []; }} class="inline-flex items-center rounded-full border border-border px-6 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
						List Another
					</button>
				</div>
			</div>
		{:else}
			<form onsubmit={handleSubmit} class="space-y-8">
				<!-- Photos -->
				<div>
					<span class="block text-sm font-semibold text-text-primary mb-1">Photos</span>
					<p class="text-xs text-text-tertiary mb-3">Up to 8 images. First image will be the cover photo.</p>

					<div class="grid grid-cols-4 gap-3">
						{#each images as image, i}
							<div class="relative aspect-square rounded-lg overflow-hidden border border-border bg-background-white group">
								<img src={image} alt="Upload {i + 1}" class="h-full w-full object-cover" />
								<button
									type="button"
									onclick={() => removeImage(i)}
									aria-label="Remove image {i + 1}"
									class="absolute top-1 right-1 w-6 h-6 bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
								>
									<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
								</button>
								{#if i === 0}
									<span class="absolute bottom-1 left-1 text-[10px] bg-primary text-white px-1.5 py-0.5 rounded font-medium">Cover</span>
								{/if}
							</div>
						{/each}

						{#if images.length < 8}
							<label
								class="aspect-square rounded-lg border-2 border-dashed border-border hover:border-primary/50 bg-background-white flex flex-col items-center justify-center cursor-pointer transition-colors {dragOver ? 'border-primary bg-primary/5' : ''}"
								ondragover={(e) => { e.preventDefault(); dragOver = true; }}
								ondragleave={() => dragOver = false}
								ondrop={(e) => { e.preventDefault(); dragOver = false; }}
							>
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-text-tertiary mb-1"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
								<span class="text-[11px] text-text-tertiary">Add Photo</span>
								<input type="file" accept="image/*" multiple class="hidden" onchange={handleImageUpload} />
							</label>
						{/if}
					</div>
				</div>

				<!-- Title -->
				<div>
					<label for="title" class="block text-sm font-semibold text-text-primary mb-1">Title</label>
					<p class="text-xs text-text-tertiary mb-2">Include brand, material, or era for better discoverability.</p>
					<input
						id="title"
						type="text"
						bind:value={title}
						placeholder="e.g. Mid-Century Teak Sideboard"
						required
						class="w-full rounded-lg border border-border bg-background-white px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
					/>
				</div>

				<!-- Description -->
				<div>
					<label for="description" class="block text-sm font-semibold text-text-primary mb-1">Description</label>
					<p class="text-xs text-text-tertiary mb-2">Describe condition, dimensions, history, and anything a buyer should know.</p>
					<textarea
						id="description"
						bind:value={description}
						rows="5"
						placeholder="Tell the story of this item..."
						required
						class="w-full rounded-lg border border-border bg-background-white px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none"
					></textarea>
				</div>

				<!-- Category -->
				<div>
					<label for="category" class="block text-sm font-semibold text-text-primary mb-1">Category</label>
					<select
						id="category"
						bind:value={category}
						required
						class="w-full rounded-lg border border-border bg-background-white px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
					>
						<option value="" disabled>Select a category</option>
						{#each categories as cat}
							<option value={cat}>{cat}</option>
						{/each}
					</select>
				</div>

				<!-- Condition -->
				<div>
					<span class="block text-sm font-semibold text-text-primary mb-2">Condition</span>
					<div class="flex flex-wrap gap-2">
						{#each conditions as cond}
							<button
								type="button"
								onclick={() => condition = cond}
								class="text-sm px-4 py-2 rounded-full border transition-colors {condition === cond ? 'border-primary bg-primary/10 text-primary font-medium' : 'border-border text-text-secondary hover:border-primary/50'}"
							>
								{cond}
							</button>
						{/each}
					</div>
				</div>

				<!-- Price -->
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label for="price" class="block text-sm font-semibold text-text-primary mb-1">Price (Rp)</label>
						<input
							id="price"
							type="number"
							bind:value={price}
							placeholder="e.g. 5000000"
							required
							class="w-full rounded-lg border border-border bg-background-white px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
						/>
					</div>
					<div>
						<label for="original-price" class="block text-sm font-semibold text-text-primary mb-1">Original Price <span class="font-normal text-text-tertiary">(optional)</span></label>
						<input
							id="original-price"
							type="number"
							bind:value={originalPrice}
							placeholder="e.g. 10000000"
							class="w-full rounded-lg border border-border bg-background-white px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
						/>
					</div>
				</div>

				<label class="flex items-center gap-2 cursor-pointer -mt-4">
					<input type="checkbox" bind:checked={negotiable} class="rounded border-border text-primary focus:ring-primary" />
					<span class="text-sm text-text-secondary">Price is negotiable</span>
				</label>

				<!-- Location -->
				<div>
					<label for="location" class="block text-sm font-semibold text-text-primary mb-1">Pickup Location</label>
					<select
						id="location"
						bind:value={pickupLocation}
						required
						class="w-full rounded-lg border border-border bg-background-white px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
					>
						<option value="" disabled>Select neighborhood</option>
						{#each neighborhoods as hood}
							<option value={hood}>{hood}</option>
						{/each}
					</select>
				</div>

				<!-- Delivery -->
				<div>
					<span class="block text-sm font-semibold text-text-primary mb-2">Delivery Options</span>
					<div class="flex flex-wrap gap-2">
						{#each deliveryOptions as opt}
							<button
								type="button"
								onclick={() => deliveryOption = opt}
								class="text-sm px-4 py-2 rounded-full border transition-colors {deliveryOption === opt ? 'border-primary bg-primary/10 text-primary font-medium' : 'border-border text-text-secondary hover:border-primary/50'}"
							>
								{opt}
							</button>
						{/each}
					</div>
				</div>

				<!-- Instagram -->
				<div>
					<label for="instagram" class="block text-sm font-semibold text-text-primary mb-1">Instagram Handle</label>
					<p class="text-xs text-text-tertiary mb-2">Buyers will contact you via Instagram DM. Make sure your DMs are open.</p>
					<div class="relative">
						<span class="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-text-tertiary">@</span>
						<input
							id="instagram"
							type="text"
							bind:value={instagramHandle}
							placeholder="your.handle"
							required
							class="w-full rounded-lg border border-border bg-background-white pl-8 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
						/>
					</div>
				</div>

				<!-- Submit -->
				<div class="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
					<button
						type="submit"
						class="flex-1 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
					>
						Publish Listing
					</button>
					<button
						type="button"
						class="rounded-lg border border-border px-6 py-3 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
					>
						Save as Draft
					</button>
				</div>
			</form>
		{/if}
	</div>
</div>
