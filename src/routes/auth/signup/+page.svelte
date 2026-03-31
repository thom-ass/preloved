<script lang="ts">
	import { signUpWithEmail, signInWithGoogle } from '$lib/stores/auth';

	let email = $state('');
	let password = $state('');
	let error = $state('');
	let success = $state(false);
	let submitting = $state(false);

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';
		submitting = true;
		try {
			await signUpWithEmail(email, password);
			success = true;
		} catch (err: any) {
			error = err.message || 'Failed to sign up';
		} finally {
			submitting = false;
		}
	}

	async function handleGoogle() {
		try {
			await signInWithGoogle();
		} catch (err: any) {
			error = err.message || 'Failed to sign in with Google';
		}
	}
</script>

<svelte:head>
	<title>Sign Up — Preloved</title>
</svelte:head>

<div class="mx-auto max-w-md px-6 py-16">
	<div class="text-center mb-8">
		<h1 class="font-serif text-3xl text-text-primary mb-2">Join Preloved</h1>
		<p class="text-sm text-text-secondary">Create your account to start buying and selling</p>
	</div>

	<div class="bg-background-white border border-border rounded-xl p-6">
		{#if success}
			<div class="text-center py-8">
				<div class="w-14 h-14 mx-auto mb-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
					<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
				</div>
				<h2 class="font-serif text-xl text-text-primary mb-2">Check your email</h2>
				<p class="text-sm text-text-secondary">We sent a confirmation link to <strong>{email}</strong></p>
			</div>
		{:else}
			<button
				onclick={handleGoogle}
				class="w-full flex items-center justify-center gap-3 rounded-lg border border-border px-4 py-3 text-sm font-medium text-text-primary hover:bg-border/20 transition-colors"
			>
				<svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
				Continue with Google
			</button>

			<div class="relative my-6">
				<div class="absolute inset-0 flex items-center"><div class="w-full border-t border-border"></div></div>
				<div class="relative flex justify-center text-xs"><span class="bg-background-white px-3 text-text-tertiary">or sign up with email</span></div>
			</div>

			{#if error}
				<div class="mb-4 rounded-lg bg-sold/10 border border-sold/20 px-4 py-3 text-sm text-sold">{error}</div>
			{/if}

			<form onsubmit={handleSubmit} class="space-y-4">
				<div>
					<label for="email" class="block text-sm font-medium text-text-primary mb-1">Email</label>
					<input
						id="email"
						type="email"
						bind:value={email}
						required
						class="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
						placeholder="you@example.com"
					/>
				</div>
				<div>
					<label for="password" class="block text-sm font-medium text-text-primary mb-1">Password</label>
					<input
						id="password"
						type="password"
						bind:value={password}
						required
						minlength="6"
						class="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
						placeholder="At least 6 characters"
					/>
				</div>
				<button
					type="submit"
					disabled={submitting}
					class="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-dark transition-colors disabled:opacity-50"
				>
					{submitting ? 'Creating account...' : 'Create Account'}
				</button>
			</form>

			<p class="mt-6 text-center text-sm text-text-secondary">
				Already have an account? <a href="/auth/login" class="text-primary hover:text-primary-dark font-medium">Sign In</a>
			</p>
		{/if}
	</div>
</div>
