<script lang="ts">
    import { enhance } from '$app/forms';
    import type { ActionData } from './$types';

    // The ActionData export remains exactly as requested
    export let form: ActionData;
</script>

<!-- 
    Login Terminal Design
    1. Background: Deep gray/black gradient (bg-gray-950) with a subtle pattern for a high-tech feel.
    2. Centering: Uses flex to perfectly center the login card on the screen.
-->
<div class="min-h-screen flex items-center justify-center p-4 sm:p-6 
            bg-gray-950 relative overflow-hidden">
    
    <!-- Subtle Background Grid/Glow Effect (Aesthetic enhancement) -->
    <div class="absolute inset-0 opacity-20 pointer-events-none">
        <div class="absolute inset-0 bg-repeat [background-size:100px_100px] [background-image:linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)]"></div>
        <div class="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-red-900/10 animate-pulse-slow"></div>
    </div>

    <!-- Login Card: High-Contrast and Secure Look -->
    <div class="relative w-full max-w-md bg-gray-900 rounded-2xl shadow-2xl p-8 space-y-6 
                border-t-4 border-blue-600 backdrop-blur-sm z-10 transition-all duration-300">

        <!-- Header (Updated to reflect the new theme name) -->
        <h1 class="text-3xl font-extrabold text-white text-center tracking-wider">
            <span class="text-blue-400">CYBER-ACCESS</span> PORTAL
        </h1>
        <p class="text-sm text-center text-gray-400">
            Log in to continue your mission or register a new profile.
        </p>

        <!-- Error Message Feedback -->
        {#if form?.message}
            <div class="bg-red-900/50 border border-red-500 text-red-300 p-3 rounded-lg font-medium">
                🚨 Access Denied: {form.message}
            </div>
        {/if}

        <!-- Form -->
        <form method="post" action="?/login" use:enhance class="space-y-5">
            
            <!-- Username Input -->
            <label class="block">
                <span class="block text-sm font-medium text-gray-300 mb-1">Username / Tactical ID</span>
                <input
                    name="username"
                    required
                    placeholder="Enter your username"
                    class="w-full rounded-xl bg-gray-800 text-white px-4 py-3 shadow-inner border border-gray-700 
                            focus:border-blue-500 focus:ring-4 focus:ring-blue-500/50 focus:outline-none transition duration-200"
                />
            </label>

            <!-- Password Input -->
            <label class="block">
                <span class="block text-sm font-medium text-gray-300 mb-1">Security Key (Password)</span>
                <input
                    type="password"
                    name="password"
                    required
                    placeholder="Enter your password"
                    class="w-full rounded-xl bg-gray-800 text-white px-4 py-3 shadow-inner border border-gray-700 
                            focus:border-blue-500 focus:ring-4 focus:ring-blue-500/50 focus:outline-none transition duration-200"
                />
            </label>

            <!-- Buttons: Side-by-Side (Large and prominent) -->
            <div class="flex gap-4 pt-2">
                
                <!-- Login Button (Primary: Blue) -->
                <button
                    type="submit"
                    class="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-white transition 
                            hover:bg-blue-500 font-bold uppercase tracking-wider shadow-lg shadow-blue-500/30"
                >
                    Login
                </button>
                
                <!-- Register Button (Secondary: Green) -->
                <button
                    formaction="?/register"
                    class="flex-1 rounded-xl bg-green-600 px-4 py-3 text-white transition 
                            hover:bg-green-500 font-bold uppercase tracking-wider shadow-lg shadow-green-500/30"
                >
                    Register
                </button>
            </div>
            
            <p class="text-xs text-center text-gray-500 pt-2">
                Need help? <a href="/reset-password" class="text-blue-400 hover:text-blue-300 underline">Recover Access</a>
            </p>
        </form>
    </div>
</div>