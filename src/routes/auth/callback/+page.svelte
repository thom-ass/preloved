<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { supabase } from '$lib/supabase';

	onMount(async () => {
		const { error } = await supabase.auth.getSession();
		if (error) {
			console.error('Auth callback error:', error);
		}
		goto('/');
	});
</script>

<div class="flex items-center justify-center py-32">
	<div class="text-center">
		<div class="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
		<p class="text-sm text-text-secondary">Signing you in...</p>
	</div>
</div>
