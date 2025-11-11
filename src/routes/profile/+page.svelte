<script lang="ts">
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  export let data: {
    user: { id: string; username: string; isAdmin?: boolean };
    stats: {
      totalOrders: number;
      pendingOrders: number;
      deliveredOrders: number;
      totalSpent: number; // in USD
    };
  };

  const formatPrice = (usd: number) =>
    `₱${Math.round((usd ?? 0) * 56).toLocaleString('en-US')}`;

  // Dynamic "level" based on activity
  $: level =
    data.stats.totalOrders >= 10
      ? 'Legendary Collector'
      : data.stats.totalOrders >= 5
      ? 'Pro Shopper'
      : data.stats.totalOrders >= 1
      ? 'New Challenger'
      : 'Rookie';

  // Stat cards
  $: statCards = [
    {
      title: 'Total Orders',
      value: data.stats.totalOrders,
      icon: '📦',
      color:
        'from-sky-500/18 via-slate-950 to-slate-950 border-sky-400/60 text-sky-100'
    },
    {
      title: 'Orders Pending',
      value: data.stats.pendingOrders,
      icon: '🕒',
      color:
        'from-amber-400/18 via-slate-950 to-slate-950 border-amber-300/65 text-amber-100'
    },
    {
      title: 'Orders Delivered',
      value: data.stats.deliveredOrders,
      icon: '✅',
      color:
        'from-emerald-500/18 via-slate-950 to-slate-950 border-emerald-300/60 text-emerald-100'
    },
    {
      title: 'Total Spent',
      value: formatPrice(data.stats.totalSpent),
      icon: '💸',
      color:
        'from-indigo-500/18 via-slate-950 to-slate-950 border-indigo-300/65 text-indigo-100',
      isMoney: true
    }
  ];

  // Achievements / badges
  $: userBadges = [
    {
      name: 'First Purchase',
      acquired: data.stats.totalOrders >= 1,
      description: 'Complete your first gaming laptop order.'
    },
    {
      name: 'Spending Spree',
      acquired: data.stats.totalSpent > 500,
      description: 'Spend over ₱28,000 (around $500) on gaming gear.'
    },
    {
      name: 'Three Orders',
      acquired: data.stats.totalOrders >= 3,
      description: 'Successfully place 3 or more orders.'
    },
    {
      name: 'Loyal Customer',
      acquired: false,
      description: 'Reach 1 year of active membership to unlock this badge.'
    }
  ];

  let mobileMenuOpen = false;
  const toggleMobileMenu = () => {
    mobileMenuOpen = !mobileMenuOpen;
  };
</script>

<div class="relative min-h-screen overflow-hidden bg-slate-900 text-slate-100">
  <!-- soft animated background glow -->
  <div
    class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.26),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.2),_transparent_45%)] bg-glow"
  ></div>

  <div class="relative z-10 flex min-h-screen flex-col">
    <!-- NAVBAR (Profile active, Dashboard only if admin; dashboard near logout) -->
    <nav
      class="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 px-6 py-3.5 text-slate-100 backdrop-blur supports-[backdrop-filter]:bg-slate-950/80"
      in:fly={{ y: -16, duration: 550, easing: cubicOut }}
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between">
        <a
          href="/"
          class="text-2xl font-extrabold tracking-[0.18em] text-blue-400 uppercase"
        >
          <span class="text-emerald-400">Game</span>Tech
        </a>

        <!-- Desktop nav -->
        <div class="hidden items-center gap-6 text-sm font-medium md:flex">
          <a href="/homepage" class="hover:text-blue-300 transition-colors">
            Home
          </a>
          <a href="/shop" class="hover:text-blue-300 transition-colors">
            Shop
          </a>
          <a href="/cart" class="hover:text-blue-300 transition-colors">
            Cart
          </a>
          <a href="/orders" class="hover:text-blue-300 transition-colors">
            Orders
          </a>

          <a
            href="/profile"
            class="text-blue-300 underline underline-offset-4"
          >
            Profile
          </a>

          {#if data.user?.isAdmin}
            <a
              href="/dashboard"
              class="rounded-full border border-emerald-400/60 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200 hover:bg-emerald-400/25 transition-colors"
            >
              Dashboard
            </a>
          {/if}

          <form method="POST" action="?/logout">
            <button
              type="submit"
              class="rounded-full bg-red-500 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md shadow-red-500/40 hover:bg-red-400 transition-colors"
            >
              Logout
            </button>
          </form>
        </div>

        <!-- Mobile menu button -->
        <button
          class="rounded-full border border-white/10 p-2 text-slate-200 transition hover:bg-white/5 md:hidden"
          on:click={toggleMobileMenu}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? '✖' : '☰'}
        </button>
      </div>

      {#if mobileMenuOpen}
        <div
          class="mt-3 space-y-2 border-t border-slate-700 bg-slate-950/95 px-3 pb-3 pt-3 text-sm font-medium text-slate-100 md:hidden"
          in:fly={{ y: -14, duration: 450, easing: cubicOut }}
        >
          <a
            href="/homepage"
            class="block rounded-lg px-3 py-2 hover:bg-slate-800 hover:text-blue-200"
          >
            Home
          </a>
          <a
            href="/shop"
            class="block rounded-lg px-3 py-2 hover:bg-slate-800 hover:text-blue-200"
          >
            Shop
          </a>
          <a
            href="/cart"
            class="block rounded-lg px-3 py-2 hover:bg-slate-800 hover:text-blue-200"
          >
            Cart
          </a>
          <a
            href="/orders"
            class="block rounded-lg px-3 py-2 hover:bg-slate-800 hover:text-blue-200"
          >
            Orders
          </a>

          <a
            href="/profile"
            class="block rounded-lg bg-slate-800 px-3 py-2 text-blue-200"
          >
            Profile
          </a>

          {#if data.user?.isAdmin}
            <a
              href="/dashboard"
              class="block rounded-lg mt-1 px-3 py-2 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/10"
            >
              Dashboard
            </a>
          {/if}

          <form method="POST" action="?/logout" class="pt-1">
            <button
              type="submit"
              class="block w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-400"
            >
              Logout
            </button>
          </form>
        </div>
      {/if}
    </nav>

    <!-- MAIN -->
    <main class="flex-1 px-6 py-10 md:py-16 lg:px-10">
      <div class="mx-auto max-w-6xl space-y-10">
        <!-- HERO / PROFILE CARD -->
        <section
          class="profile-card-soft rounded-3xl border border-sky-500/40 bg-slate-900/90 p-8 text-center shadow-[0_40px_100px_-45px_rgba(56,189,248,0.9)] sm:p-10"
          in:fly={{ y: -32, duration: 800, delay: 150, easing: cubicOut }}
        >
          <div class="flex flex-col items-center gap-4">
            <div
              class="avatar-ring flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-400 text-3xl font-bold text-slate-950 sm:h-24 sm:w-24"
            >
              {data.user.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <p
                class="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200"
              >
                Player profile
              </p>
              <h1
                class="mt-2 text-3xl font-black tracking-tight text-slate-50 sm:text-4xl"
              >
                {data.user.username}
              </h1>
              <p class="mt-2 text-xs text-slate-400 sm:text-sm">
                User ID:
                <span class="font-mono text-slate-300">{data.user.id}</span>
              </p>
              <p class="mt-1 text-sm text-slate-300">
                Level:
                <span class="font-semibold text-emerald-300">{level}</span>
              </p>
            </div>

            <div
              class="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-300"
            >
              <div
                class="rounded-full border border-slate-700/80 bg-slate-950/80 px-4 py-2 backdrop-blur-sm"
              >
                Total orders:
                <span class="font-semibold text-sky-300">
                  {data.stats.totalOrders}
                </span>
              </div>
              <div
                class="rounded-full border border-emerald-500/50 bg-emerald-500/10 px-4 py-2"
              >
                Total spent:
                <span class="font-semibold text-emerald-300">
                  {formatPrice(data.stats.totalSpent)}
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- STATS GRID -->
        <section>
          <h2
            class="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300 sm:text-sm"
            in:fly={{ y: 14, duration: 600, delay: 260, easing: cubicOut }}
          >
            Account activity summary
          </h2>

          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {#each statCards as card, i}
              <article
                class={`stat-card rounded-2xl border ${card.color} bg-gradient-to-br p-5 shadow-lg`}
                style={`animation-delay:${i * 120}ms`}
                in:fly={{ y: 40, duration: 750, delay: 320 + i * 130, easing: cubicOut }}
              >
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <p class="text-[11px] font-semibold uppercase tracking-[0.22em]">
                      {card.title}
                    </p>
                  </div>
                  <span class="text-2xl">{card.icon}</span>
                </div>

                {#if card.isMoney}
                  <p class="mt-4 text-2xl font-black text-emerald-300">
                    {card.value}
                  </p>
                {:else}
                  <p class="mt-4 text-2xl font-black text-slate-50">
                    {card.value}
                  </p>
                {/if}
              </article>
            {/each}
          </div>
        </section>

        <!-- BOTTOM GRID: Achievements + Quick actions -->
        <section class="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <!-- Achievements -->
          <div
            class="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-7 shadow-lg backdrop-blur-sm"
            in:fly={{ x: -34, duration: 750, delay: 550, easing: cubicOut }}
          >
            <h3 class="flex items-center gap-2 text-xl font-semibold text-slate-50">
              <span class="text-yellow-400 text-2xl">⭐</span>
              Your achievements
            </h3>
            <p class="mt-1 text-sm text-slate-400">
              These badges track your progress as a GameTech customer.
              Hover on <span class="text-slate-200 font-semibold">LOCKED</span> to see how to unlock them.
            </p>

            <div class="mt-5 space-y-3">
              {#each userBadges as badge, i}
                <div
                  class={`group relative flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition
                    ${
                      badge.acquired
                        ? 'border-emerald-400/70 bg-emerald-500/10'
                        : 'border-slate-700 bg-slate-950/80'
                    }`}
                  style={`animation-delay:${i * 120}ms`}
                  in:fly={{ y: 18, duration: 650, delay: 620 + i * 130, easing: cubicOut }}
                >
                  <span class="text-2xl">
                    {badge.acquired ? '🏆' : '🔒'}
                  </span>
                  <div class="flex-1">
                    <p class="font-semibold text-slate-50">{badge.name}</p>
                    <p class="text-xs text-slate-300">{badge.description}</p>
                  </div>

                  {#if badge.acquired}
                    <span
                      class="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300"
                    >
                      Earned
                    </span>
                  {:else}
                    <div class="relative">
                      <span
                        class="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 cursor-help"
                      >
                        Locked
                      </span>
                      <!-- tooltip -->
                      <div
                        class="pointer-events-none absolute right-0 top-full z-20 mt-2 w-56 rounded-xl border border-slate-700 bg-slate-950/95 px-3 py-2 text-[11px] text-slate-200 opacity-0 shadow-lg transition duration-220 ease-out group-hover:opacity-100 group-hover:translate-y-0 translate-y-1"
                      >
                        <span class="font-semibold text-slate-50">
                          How to unlock:
                        </span>
                        <br />
                        {badge.description}
                      </div>
                    </div>
                  {/if}
                </div>
              {/each}
            </div>
          </div>

          <!-- Quick Actions -->
          <div
            class="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-7 shadow-lg backdrop-blur-sm"
            in:fly={{ x: 34, duration: 750, delay: 580, easing: cubicOut }}
          >
            <h3 class="flex items-center gap-2 text-xl font-semibold text-slate-50">
              <span class="text-sky-400 text-2xl">🔗</span>
              Quick actions
            </h3>
            <p class="mt-1 text-sm text-slate-400">
              High-priority actions with strong button-style visuals so you instantly know they’re clickable.
            </p>

            <div class="mt-5 space-y-3 text-sm">
              <a
                href="/orders"
                class="quick-action group flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-sky-500/90 via-sky-500 to-sky-400 px-4 py-4 text-slate-950 shadow-lg"
              >
                <div class="flex items-center gap-3">
                  <span class="text-2xl">📦</span>
                  <div class="text-left">
                    <p class="text-sm font-semibold uppercase tracking-[0.16em]">
                      View orders
                    </p>
                    <p class="text-xs text-slate-900/90">
                      Track your gaming laptop deliveries and history.
                    </p>
                  </div>
                </div>
                <span class="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="/shop"
                class="quick-action group flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-emerald-500/90 via-emerald-500 to-emerald-400 px-4 py-4 text-slate-950 shadow-lg"
              >
                <div class="flex items-center gap-3">
                  <span class="text-2xl">🛒</span>
                  <div class="text-left">
                    <p class="text-sm font-semibold uppercase tracking-[0.16em]">
                      Continue shopping
                    </p>
                    <p class="text-xs text-slate-900/90">
                      Browse new gaming laptops and deals.
                    </p>
                  </div>
                </div>
                <span class="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="/support"
                class="quick-action group flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-400/95 to-amber-300 px-4 py-4 text-slate-950 shadow-lg"
              >
                <div class="flex items-center gap-3">
                  <span class="text-2xl">❓</span>
                  <div class="text-left">
                    <p class="text-sm font-semibold uppercase tracking-[0.16em]">
                      Help &amp; support
                    </p>
                    <p class="text-xs text-slate-900/90">
                      Open a ticket if you’re stuck or have issues.
                    </p>
                  </div>
                </div>
                <span class="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="/logout"
                class="quick-action group flex items-center justify-between gap-3 rounded-2xl border border-slate-600 bg-slate-900 px-4 py-4 text-slate-200 shadow-md"
              >
                <div class="flex items-center gap-3">
                  <span class="text-2xl">➡️</span>
                  <div class="text-left">
                    <p class="text-sm font-semibold uppercase tracking-[0.16em]">
                      Logout
                    </p>
                    <p class="text-xs text-slate-400">
                      Safely sign out of your GameTech account.
                    </p>
                  </div>
                </div>
                <span class="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
</div>

<style>
  /* Background subtle movement - slower */
  @keyframes glowMove {
    0% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    50% {
      transform: translateY(-8px) scale(1.02);
      opacity: 0.9;
    }
    100% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
  }

  .bg-glow {
    animation: glowMove 26s ease-in-out infinite;
  }

  /* Profile card gentle float - slower */
  @keyframes softFloatSlow {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-6px);
    }
  }

  .profile-card-soft {
    animation: softFloatSlow 22s ease-in-out infinite;
  }

  /* Stat cards micro interactions */
  .stat-card {
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease,
      border-color 0.3s ease,
      background 0.3s ease;
  }

  .stat-card:hover {
    transform: translateY(-6px) scale(1.01);
    border-color: rgba(96, 165, 250, 0.9);
    box-shadow: 0 26px 70px -32px rgba(59, 130, 246, 0.85);
  }

  .stat-card:nth-child(4):hover {
    /* Total Spent emphasis */
    transform: translateY(-6px) scale(1.03);
    border-color: rgba(52, 211, 153, 0.95);
    box-shadow: 0 30px 80px -34px rgba(16, 185, 129, 0.9);
  }

  /* Quick action buttons */
  .quick-action {
    transition:
      transform 0.26s ease,
      box-shadow 0.26s ease,
      filter 0.26s ease;
  }

  .quick-action:hover {
    transform: translateY(-4px);
    filter: brightness(1.03);
  }

  /* Avatar ring */
  .avatar-ring {
    position: relative;
  }

  .avatar-ring::before {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: 9999px;
    border: 2px solid rgba(96, 165, 250, 0.7);
    opacity: 0.35;
    filter: blur(1px);
  }
</style>
