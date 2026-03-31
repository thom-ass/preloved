<script lang="ts">
	import { page } from '$app/state';
</script>

<nav class="border-b border-border bg-background-white/80 backdrop-blur-sm sticky top-0 z-50">
	<div class="mx-auto max-w-[1440px] px-6 md:px-20">
		<div class="flex h-16 items-center justify-between">
			<a href="/" class="font-serif text-2xl tracking-tight text-text-primary">
				Preloved
			</a>

			<div class="hidden md:flex items-center gap-8">
				<a
					href="/browse"
					class="text-sm font-medium transition-colors {page.url.pathname.startsWith('/browse') ? 'text-primary' : 'text-text-secondary hover:text-text-primary'}"
				>
					Browse
				</a>
				<a
					href="/sell"
					class="text-sm font-medium transition-colors {page.url.pathname === '/sell' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'}"
				>
					Sell
				</a>
			</div>

			<div class="flex items-center gap-3">
				<a
					href="/sell"
					class="hidden md:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
				>
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
					List an Item
				</a>

				<a
					href="/auth/login"
					class="hidden md:inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-tertiary transition-colors"
				>
					Sign In
				</a>

				<!-- Mobile menu button -->
				<button class="md:hidden p-2 text-text-secondary hover:text-text-primary" aria-label="Menu">
					<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
				</button>
			</div>
		</div>
	</div>
</nav>
