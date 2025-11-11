<script lang="ts">
  import { fade, fly, scale } from 'svelte/transition';

  type Laptop = {
    name: string;
    brand: string;
    spec: string;
    price: number;
    image: string;
  };

  type User = {
    id: string;
    username: string;
    email?: string;
    isAdmin?: boolean;
  };

  export let data: {
    user: User;
    laptops: Laptop[];
    usdToPhp: number;
  };

  const CURRENCY_SYMBOL = '₱';
  const formatPrice = (usdPrice: number): string => {
    const phpPrice = Math.round(usdPrice * data.usdToPhp);
    return `${CURRENCY_SYMBOL}${phpPrice.toLocaleString('en-US')}`;
  };

  function addToCart(laptop: Laptop) {
    const raw = localStorage.getItem('cart');
    const cart = raw ? JSON.parse(raw) : [];

    const match = cart.find(
      (item: Laptop & { quantity: number }) => item.name === laptop.name
    );
    if (match) {
      match.quantity += 1;
    } else {
      cart.push({ ...laptop, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    showModal = true;
    modalTitle = 'Gaming laptop added to cart!';
    modalMessage = `${laptop.name} is now waiting in your cart.`;
  }

  let mobileMenuOpen = false;
  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  let showModal = false;
  let modalTitle = '';
  let modalMessage = '';

  const closeModal = () => (showModal = false);

  // modal form state (for UX only)
  let orderTimeline = 'This week';
  let mainGame = '';

  const handleModalFormSubmit = () => {
    // could use this data later, for now just close modal
    showModal = false;
  };

  const parseSpec = (spec: string) =>
    spec
      .split(/[\n•,|]/)
      .map((segment) => segment.trim())
      .filter(Boolean);

  const totalModels = data.laptops.length;
  const featuredBrands = [...new Set(data.laptops.map((laptop) => laptop.brand))].slice(
    0,
    5
  );
  const currentYear = new Date().getFullYear();
</script>

<div class="relative min-h-screen overflow-hidden bg-slate-900 text-slate-100">
  <!-- animated background glow -->
  <div
    class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.18),_transparent_50%)] bg-drift"
  ></div>

  <div class="relative z-10 flex min-h-screen flex-col">
    <!-- NAVBAR (matches other pages) -->
    <nav
      class="sticky top-0 z-50 border-b border-slate-700 bg-slate-900/90 px-6 py-4 text-slate-100 backdrop-blur supports-[backdrop-filter]:bg-slate-900/80"
      in:fly={{ y: -20, duration: 300 }}
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between">
        <a
          href="/homepage"
          class="text-2xl font-extrabold tracking-[0.18em] text-blue-400 uppercase transition hover:text-blue-300"
        >
          <span class="text-emerald-400">Game</span>Tech
        </a>

        <!-- desktop nav -->
        <div class="hidden items-center gap-6 text-sm font-medium md:flex">
          <a href="/homepage" class="hover:text-blue-300 transition-colors">Home</a>
          <a
            href="/shop"
            class="text-blue-300 underline underline-offset-4"
          >
            Shop
          </a>
          <a href="/cart" class="hover:text-blue-300 transition-colors">Cart</a>
          <a href="/orders" class="hover:text-blue-300 transition-colors">Orders</a>
          <a href="/profile" class="hover:text-blue-300 transition-colors">Profile</a>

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

        <!-- mobile toggle -->
        <button
          class="rounded-full border border-white/10 p-2 text-2xl text-slate-200 transition hover:bg-white/5 md:hidden"
          on:click={toggleMobileMenu}
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? '✖' : '☰'}
        </button>
      </div>

      <!-- mobile menu -->
      {#if mobileMenuOpen}
        <div
          class="mt-4 space-y-2 border-t border-white/10 bg-slate-900 px-6 pb-5 pt-4 text-sm font-medium text-slate-100 md:hidden"
          transition:fade={{ duration: 150 }}
        >
          <a
            href="/homepage"
            class="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-blue-200 transition-colors"
          >
            Home
          </a>
          <a
            href="/shop"
            class="block rounded-lg bg-blue-500/20 px-3 py-2 text-blue-100"
          >
            Shop
          </a>
          <a
            href="/cart"
            class="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-blue-200 transition-colors"
          >
            Cart
          </a>
          <a
            href="/orders"
            class="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-blue-200 transition-colors"
          >
            Orders
          </a>
          <a
            href="/profile"
            class="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-blue-200 transition-colors"
          >
            Profile
          </a>

          <form method="POST" action="?/logout">
            <button
              type="submit"
              class="mt-3 w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-400 transition-colors"
            >
              Logout
            </button>
          </form>
        </div>
      {/if}
    </nav>

    <!-- MAIN CONTENT -->
    <main
      class="flex-1 px-6 py-12 md:py-16 lg:px-10"
      in:fade={{ duration: 350 }}
    >
      <div class="mx-auto max-w-7xl">
        <!-- HERO / OVERVIEW -->
        <section
          class="grid gap-10 rounded-3xl border border-slate-600/60 bg-slate-800/80 p-8 shadow-[0_35px_70px_-30px_rgba(56,189,248,0.45)] backdrop-blur-md lg:grid-cols-[1.5fr,1fr]"
          in:fly={{ y: 20, duration: 350, delay: 80 }}
        >
          <div class="space-y-6">
            <p
              class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-200 badge-glow"
            >
              Gaming laptop catalog
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
            </p>
            <h1
              class="text-4xl font-black leading-tight text-slate-50 sm:text-5xl lg:text-6xl"
            >
              Choose your next gaming rig
            </h1>
            <p class="text-base text-slate-200 sm:text-lg max-w-2xl">
              GameTech focuses only on <span class="font-semibold text-emerald-200">gaming laptops</span>.
              No office laptops, no random gadgets — just builds tuned for smooth FPS,
              fast load times, and stable performance in your favorite titles.
            </p>

            <div class="grid gap-4 sm:grid-cols-3 mt-4">
              <div
                class="rounded-2xl border border-slate-600/70 bg-slate-900/80 p-5 shadow-[0_20px_45px_-25px_rgba(56,189,248,0.6)] card-appear"
              >
                <p
                  class="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200"
                >
                  Total models
                </p>
                <p class="mt-2 text-3xl font-bold text-white">{totalModels}+</p>
                <p class="text-xs text-slate-400">
                  Curated gaming laptops ready for action.
                </p>
              </div>
              <div
                class="rounded-2xl border border-slate-600/70 bg-slate-900/80 p-5 shadow-[0_20px_45px_-25px_rgba(129,140,248,0.5)] card-appear"
              >
                <p
                  class="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200"
                >
                  Featured brands
                </p>
                <p class="mt-2 text-sm font-semibold text-emerald-200">
                  {featuredBrands.join(', ')}
                </p>
                <p class="text-xs text-slate-400">
                  Trusted names in performance gaming.
                </p>
              </div>
              <div
                class="rounded-2xl border border-slate-600/70 bg-slate-900/80 p-5 shadow-[0_20px_45px_-25px_rgba(16,185,129,0.6)] card-appear"
              >
                <p
                  class="text-xs font-semibold uppercase tracking-[0.3em] text-blue-200"
                >
                  Built to play
                </p>
                <p class="mt-2 text-sm font-semibold text-white">
                  Smooth, responsive, and tournament-ready.
                </p>
                <p class="text-xs text-slate-400">
                  Tuned for esports and AAA gaming.
                </p>
              </div>
            </div>
          </div>

          <!-- ASIDE: player + image -->
          <aside
            class="space-y-6 rounded-2xl border border-slate-600/70 bg-slate-900/85 p-6 soft-float"
            in:fly={{ x: 30, duration: 350, delay: 150 }}
          >
            <!-- laptop image -->
            <div class="relative h-36 sm:h-40 rounded-2xl overflow-hidden mb-2 card-appear">
              <img
                src="https://i.pinimg.com/736x/2e/95/e1/2e95e14612145f6e443b840fce283ab9.jpg"
                alt="RGB gaming laptop on a desk"
                class="h-full w-full object-cover"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/10 to-transparent"></div>
              <div class="absolute left-3 bottom-3 rounded-full bg-slate-900/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-200">
                RGB gaming setup
              </div>
            </div>

            <div
              class="flex items-center gap-4 rounded-2xl border border-slate-600/70 bg-slate-800/80 p-4"
            >
              <div
                class="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/20 text-2xl text-emerald-200"
              >
                🎮
              </div>
              <div>
                <p
                  class="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200"
                >
                  Logged in player
                </p>
                <p class="text-lg font-semibold text-white">
                  {data.user.username}
                </p>
                {#if data.user.email}
                  <p class="text-xs text-slate-400">{data.user.email}</p>
                {/if}
              </div>
            </div>

            <div
              class="rounded-2xl border border-slate-600/70 bg-slate-800/80 p-5 text-sm text-slate-200"
            >
              <p class="font-semibold text-blue-100">How to get started</p>
              <p class="mt-2 text-slate-200">
                Scroll through the builds below, pick a laptop that matches your games and
                budget, then add it to your cart. You can review everything on the cart page
                before checking out.
              </p>
            </div>
          </aside>
        </section>

        <!-- PRODUCT GRID -->
        <section class="mt-16">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p
                class="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200"
              >
                Gaming laptop lineup
              </p>
              <h2 class="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Pick your next setup
              </h2>
            </div>
            <p class="max-w-xl text-sm text-slate-200">
              Every laptop here is chosen for gaming first — strong GPUs, fast SSDs, and
              cooling designed for long sessions, whether you’re grinding ranked or
              just playing with friends.
            </p>
          </div>

          <div
            class="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {#each data.laptops as laptop, i (laptop.name)}
              <article
                class="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-600/70 bg-slate-800/80 shadow-[0_35px_70px_-30px_rgba(59,130,246,0.4)] transition duration-300 hover:border-emerald-300/70 hover:shadow-[0_45px_90px_-35px_rgba(16,185,129,0.55)] hover:-translate-y-1.5 card-appear"
                in:fly={{ y: 25, duration: 300, delay: 80 + i * 60 }}
              >
                <div class="relative h-56 overflow-hidden">
                  <img
                    src={laptop.image}
                    alt={laptop.name}
                    class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    class="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/95 to-transparent"
                  ></div>
                  <div
                    class="absolute left-4 top-4 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200"
                  >
                    {laptop.brand}
                  </div>
                </div>

                <div class="flex flex-1 flex-col p-6">
                  <h3 class="text-lg font-semibold text-white">{laptop.name}</h3>

                  <ul class="mt-4 space-y-2 text-xs text-slate-200">
                    {#each parseSpec(laptop.spec).slice(0, 3) as bullet}
                      <li class="flex items-start gap-2">
                        <span
                          class="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-300"
                        ></span>
                        <span>{bullet}</span>
                      </li>
                    {/each}
                  </ul>

                  <div class="mt-6 flex items-center justify-between">
                    <span class="text-xl font-semibold text-emerald-200">
                      {formatPrice(laptop.price)}
                    </span>
                    <button
                      on:click={() => addToCart(laptop)}
                      class="rounded-full bg-emerald-400/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-950 transition hover:bg-emerald-300 hover:-translate-y-0.5 btn-pulse"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </article>
            {/each}
          </div>
        </section>
      </div>
    </main>

    <!-- FOOTER -->
    <footer
      class="border-t border-slate-700 bg-slate-900/95 py-8"
      in:fade={{ duration: 300, delay: 150 }}
    >
      <div class="mx-auto max-w-7xl px-6 text-center text-sm text-slate-300 lg:px-10">
        <p class="font-semibold text-slate-100">GameTech — Gaming Laptops Only</p>
        <p class="mt-1">© {currentYear} GameTech. All rights reserved.</p>
        <p class="mt-1 text-xs text-slate-400">
          Built for players who want their laptop to feel like a real upgrade, not just an upgrade on paper.
        </p>
      </div>
    </footer>
  </div>

  <!-- ADD-TO-CART MODAL with accessible form -->
  {#if showModal}
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-6 backdrop-blur"
      transition:fade={{ duration: 150 }}
    >
      <div
        class="w-full max-w-md rounded-3xl border border-slate-600/70 bg-slate-900/95 p-7 text-slate-50 shadow-2xl"
        transition:scale={{ start: 0.85, duration: 180 }}
      >
        <div
          class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/15 text-2xl text-emerald-300"
        >
          ✅
        </div>
        <h2 class="mt-5 text-2xl font-bold text-slate-50 text-center">{modalTitle}</h2>
        <p class="mt-2 text-sm text-slate-300 text-center">{modalMessage}</p>

        <form
          class="mt-5 space-y-4 text-sm"
          on:submit|preventDefault={handleModalFormSubmit}
        >
          <div class="space-y-1">
            <label
              for="order-timeline"
              class="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
            >
              When do you plan to complete your order?
            </label>
            <select
              id="order-timeline"
              bind:value={orderTimeline}
              class="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
            >
              <option>This week</option>
              <option>Within this month</option>
              <option>Still comparing options</option>
            </select>
          </div>

          <div class="space-y-1">
            <label
              for="main-game"
              class="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
            >
              Main game you’ll play on this laptop
            </label>
            <input
              id="main-game"
              type="text"
              bind:value={mainGame}
              placeholder="e.g. Valorant, GTA V, Genshin Impact"
              class="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
            />
          </div>

          <p class="text-xs text-slate-500">
            This form is just to help you think about your build. You can always change your mind before checkout.
          </p>

          <div class="mt-4 flex flex-wrap justify-between gap-3">
            <a
              href="/cart"
              class="inline-flex flex-1 items-center justify-center rounded-full bg-blue-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow shadow-blue-500/40 transition hover:bg-blue-400 btn-pulse"
            >
              Go to cart
            </a>
            <button
              type="submit"
              class="inline-flex flex-1 items-center justify-center rounded-full bg-slate-700 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-50 transition hover:bg-slate-600"
            >
              Keep browsing
            </button>
          </div>

          <button
            type="button"
            on:click={closeModal}
            class="mt-4 w-full text-xs text-slate-400 hover:text-slate-200"
          >
            Close
          </button>
        </form>
      </div>
    </div>
  {/if}
</div>

<style>
  /* animated background drift */
  @keyframes bgDrift {
    0% {
      background-position: 0% 0%, 0% 100%;
    }
    50% {
      background-position: 50% 20%, 50% 80%;
    }
    100% {
      background-position: 0% 0%, 0% 100%;
    }
  }

  .bg-drift {
    background-size: 140% 140%;
    animation: bgDrift 12s ease-in-out infinite;
  }

  /* subtle floating animation for the side card */
  @keyframes softFloat {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-6px);
    }
  }

  .soft-float {
    animation: softFloat 9s ease-in-out infinite;
  }

  /* pulsing effect for primary buttons */
  @keyframes buttonPulse {
    0%,
    100% {
      box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5);
    }
    50% {
      box-shadow: 0 0 22px 0 rgba(16, 185, 129, 0.95);
    }
  }

  .btn-pulse {
    animation: buttonPulse 1.7s ease-in-out infinite;
  }

  /* entry animation for cards */
  @keyframes cardAppear {
    0% {
      opacity: 0;
      transform: translateY(18px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .card-appear {
    animation: cardAppear 0.55s ease-out;
  }

  /* little glow on the hero badge */
  @keyframes badgeGlow {
    0%,
    100% {
      box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.4);
    }
    50% {
      box-shadow: 0 0 18px 0 rgba(52, 211, 153, 0.85);
    }
  }

  .badge-glow {
    animation: badgeGlow 2.1s ease-in-out infinite;
  }
</style>
