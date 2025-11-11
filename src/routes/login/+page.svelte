<script lang="ts">
  import { enhance } from '$app/forms';
  import type { ActionData } from './$types';

  export let form: ActionData;
</script>

<div class="relative flex min-h-screen items-center justify-center bg-slate-950 px-4 sm:px-6 overflow-hidden">
  <!-- Background grid + glows -->
  <div class="pointer-events-none absolute inset-0 opacity-40">
    <!-- Tech grid -->
    <div
      class="absolute inset-0 bg-repeat [background-size:90px_90px] [background-image:linear-gradient(to_right,#111827_1px,transparent_1px),linear-gradient(to_bottom,#111827_1px,transparent_1px)]"
    ></div>
    <!-- Radial glows (now one has animate-pulse-slow) -->
    <div class="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl animate-pulse-slow"></div>
    <div class="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl"></div>
  </div>

  <!-- Floating accent shapes -->
  <div class="pointer-events-none absolute inset-0">
    <div class="animate-float-slow absolute left-[10%] top-[18%] h-20 w-20 rounded-3xl border border-cyan-400/30 bg-cyan-500/10"></div>
    <div class="animate-float-slow-delayed absolute right-[8%] bottom-[18%] h-16 w-24 rounded-3xl border border-violet-400/30 bg-violet-500/10"></div>
  </div>

  <!-- Login card -->
  <div
    class="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-[0_35px_90px_-40px_rgba(56,189,248,0.7)] backdrop-blur-xl
    animate-pop-in"
  >
    <!-- Top badge -->
    <div class="mb-4 flex items-center justify-between text-[11px] uppercase tracking-[0.25em]">
      <span class="rounded-full bg-emerald-500/10 px-3 py-1 font-semibold text-emerald-300">
        GameTech Login
      </span>
      <span class="flex items-center gap-1 text-sky-300">
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        Secure channel
      </span>
    </div>

    <!-- Title -->
    <div class="text-center">
      <h1 class="text-3xl font-black uppercase tracking-[0.25em] text-slate-50">
        ACCESS <span class="text-sky-400">PORTAL</span>
      </h1>
      <p class="mt-3 text-sm text-slate-400">
        Sign in to manage your account and keep shopping powerful gaming laptops.
      </p>
    </div>

    <!-- Error message -->
    {#if form?.message}
      <div
        class="mt-5 flex items-start gap-3 rounded-2xl border border-red-500/60 bg-red-900/30 px-4 py-3 text-sm text-red-100 animate-shake-soft"
      >
        <span class="mt-0.5 text-lg">⚠️</span>
        <div>
          <p class="font-semibold tracking-wide">Login failed</p>
          <p class="text-xs text-red-100/90">{form.message}</p>
        </div>
      </div>
    {/if}

    <!-- Form -->
    <form
      method="post"
      action="?/login"
      use:enhance
      class="mt-6 space-y-5"
    >
      <!-- Username -->
      <label class="block space-y-1.5">
        <span class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
          Username
        </span>
        <div
          class="group flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-3 py-2 transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/60"
        >
          <span class="text-slate-500 text-sm">👤</span>
          <input
            name="username"
            required
            placeholder="Enter your username"
            class="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
        </div>
      </label>

      <!-- Password -->
      <label class="block space-y-1.5">
        <span class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
          Password
        </span>
        <div
          class="group flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-3 py-2 transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/60"
        >
          <span class="text-slate-500 text-sm">🔒</span>
          <input
            type="password"
            name="password"
            required
            placeholder="Enter your password"
            class="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
        </div>
      </label>

      <!-- Actions -->
      <div class="mt-3 flex flex-col gap-3 sm:flex-row">
        <!-- Login -->
        <button
          type="submit"
          class="flex-1 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-sky-500/40 transition hover:brightness-110 hover:shadow-sky-400/60 active:scale-[0.99]"
        >
          Log in
        </button>

        <!-- Register -->
        <button
          formaction="?/register"
          class="flex-1 rounded-2xl border border-emerald-400/70 bg-emerald-500/10 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400/20 hover:border-emerald-300 active:scale-[0.99]"
        >
          Create account
        </button>
      </div>

      <p class="pt-2 text-center text-[11px] text-slate-400">
        Forgot your password?
        <a href="/reset-password" class="font-semibold text-sky-300 hover:text-sky-200 underline-offset-2 hover:underline">
          Recover access
        </a>
      </p>
    </form>

    <!-- Tiny footer hint -->
    <p class="mt-4 text-center text-[10px] text-slate-500">
      GameTech • Secure login for gamers and admins
    </p>
  </div>
</div>

<style>
  @keyframes pulse-slow {
    0% {
      opacity: 0.5;
    }
    50% {
      opacity: 1;
    }
    100% {
      opacity: 0.5;
    }
  }

  .animate-pulse-slow {
    animation: pulse-slow 7s ease-in-out infinite;
  }

  @keyframes float-slow {
    0% {
      transform: translateY(0) translateX(0);
    }
    50% {
      transform: translateY(-10px) translateX(6px);
    }
    100% {
      transform: translateY(0) translateX(0);
    }
  }

  .animate-float-slow {
    animation: float-slow 12s ease-in-out infinite;
  }

  .animate-float-slow-delayed {
    animation: float-slow 14s ease-in-out infinite;
    animation-delay: 1.5s;
  }

  @keyframes pop-in {
    0% {
      opacity: 0;
      transform: translateY(18px) scale(0.96);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .animate-pop-in {
    animation: pop-in 0.45s ease-out;
  }

  @keyframes shake-soft {
    0%,
    100% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(-2px);
    }
    50% {
      transform: translateX(2px);
    }
    75% {
      transform: translateX(-1px);
    }
  }

  .animate-shake-soft {
    animation: shake-soft 0.28s ease-out;
  }
</style>
