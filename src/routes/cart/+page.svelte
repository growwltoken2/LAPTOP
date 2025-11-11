<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { fade, fly } from 'svelte/transition';

  type User = {
    id: string;
    username: string;
    isAdmin?: boolean;
  };

  // ✅ comes from +page.server.ts
  export let data: {
    user: User | null;
  };

  type CartItem = {
    name: string;
    brand: string;
    spec: string;
    price: number;
    image: string;
    quantity: number;
  };

  let cart: CartItem[] = [];
  let usdToPhp = 56;
  let mobileMenuOpen = false;

  onMount(() => {
    const raw = localStorage.getItem('cart');
    cart = raw ? JSON.parse(raw) : [];
  });

  const formatPrice = (usd: number) =>
    `₱${Math.round(usd * usdToPhp).toLocaleString('en-US')}`;

  $: total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  $: hasItems = cart.length > 0;
  $: shippingLabel = hasItems ? 'FREE' : '—';
  $: itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function removeFromCart(name: string) {
    cart = cart.filter((item) => item.name !== name);
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  function updateQuantity(name: string, qty: number) {
    if (qty < 1 || Number.isNaN(qty)) {
      return;
    }

    cart = cart.map((item) =>
      item.name === name ? { ...item, quantity: qty } : item
    );
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  function incrementQuantity(name: string) {
    const current = cart.find((item) => item.name === name);
    if (!current) return;
    updateQuantity(name, current.quantity + 1);
  }

  function decrementQuantity(name: string) {
    const current = cart.find((item) => item.name === name);
    if (!current) return;
    updateQuantity(name, Math.max(1, current.quantity - 1));
  }

  function clearCart() {
    cart = [];
    localStorage.removeItem('cart');
  }

  function proceedToCheckout() {
    goto('/checkout');
  }
</script>

<div class="relative min-h-screen overflow-hidden bg-slate-900 text-slate-100">
  <!-- animated background glow -->
  <div
    class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.18),_transparent_45%)] bg-drift"
  ></div>

  <div class="relative z-10 flex min-h-screen flex-col">
    <!-- NAVBAR -->
    <nav
      class="sticky top-0 z-50 border-b border-slate-700 bg-slate-900/90 px-6 py-4 text-slate-100 backdrop-blur supports-[backdrop-filter]:bg-slate-900/80"
      in:fly={{ y: -18, duration: 260 }}
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between">
        <a
          href="/"
          class="text-2xl font-extrabold tracking-[0.18em] text-blue-400 uppercase transition hover:text-blue-300"
        >
          <span class="text-emerald-400">Game</span>Tech
        </a>

        <!-- desktop nav -->
        <div class="hidden items-center gap-6 text-sm font-medium md:flex">
          <a
            href="/homepage"
            class="hover:text-blue-300 transition-colors"
          >
            Home
          </a>
          <a href="/shop" class="hover:text-blue-300 transition-colors">
            Shop
          </a>
          <a
            href="/cart"
            class="text-blue-300 underline underline-offset-4"
          >
            Cart
          </a>
          <a href="/orders" class="hover:text-blue-300 transition-colors">
            Orders
          </a>
          <a href="/profile" class="hover:text-blue-300 transition-colors">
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
          class="md:hidden space-y-2 border-t border-white/10 bg-slate-900/95 px-6 pb-5 pt-4 text-sm font-medium text-slate-100"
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
            class="block rounded-lg px-3 py-2 hover:bg-white/5 hover:text-blue-200 transition-colors"
          >
            Shop
          </a>
          <a
            href="/cart"
            class="block rounded-lg bg-blue-500/25 px-3 py-2 text-blue-100"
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

          {#if data.user?.isAdmin}
            <a
              href="/dashboard"
              class="block rounded-lg px-3 py-2 text-emerald-200 hover:bg-white/5 transition-colors"
            >
              Dashboard
            </a>
          {/if}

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

    <!-- MAIN -->
    <main
      class="flex-1 px-6 pt-12 pb-20 md:pt-16 md:pb-24 lg:px-10"
      in:fade={{ duration: 350 }}
    >
      <div class="mx-auto max-w-7xl">
        <!-- Header -->
        <div
          class="mx-auto max-w-3xl text-center"
          in:fly={{ y: 20, duration: 300, delay: 60 }}
        >
          <p
            class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-200"
          >
            Cart overview
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
          </p>
          <h1
            class="mt-4 text-4xl font-black leading-tight text-slate-50 sm:text-5xl lg:text-6xl"
          >
            Gear ready for launch 🚀
          </h1>
          <p class="mt-4 text-base text-slate-200 sm:text-lg">
            Review your gaming laptops, adjust quantities, and proceed to checkout
            when everything looks good.
          </p>
          {#if hasItems}
            <p class="mt-2 text-xs text-slate-400">
              {itemCount} {itemCount === 1 ? 'unit' : 'units'} of pure gaming performance.
            </p>
          {/if}
        </div>

        {#if !hasItems}
          <!-- Empty state -->
          <div
            class="mx-auto mt-16 max-w-2xl rounded-3xl border border-slate-600/70 bg-slate-800/80 p-12 text-center shadow-[0_25px_60px_-15px_rgba(16,185,129,0.45)] card-appear"
            in:fly={{ y: 25, duration: 300, delay: 120 }}
          >
            <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-900">
              🛒
            </div>
            <h2 class="text-2xl font-semibold text-slate-100 sm:text-3xl">
              Your cart is empty
            </h2>
            <p class="mt-3 text-sm text-slate-300 sm:text-base">
              Head back to the shop and choose a gaming laptop that fits your playstyle.
            </p>
            <a
              href="/shop"
              class="mt-8 inline-flex items-center justify-center rounded-full bg-emerald-400/90 px-6 py-3 text-sm font-semibold text-slate-950 shadow shadow-emerald-400/50 transition hover:bg-emerald-300 hover:-translate-y-0.5"
            >
              Browse gaming laptops
            </a>
          </div>
        {:else}
          <!-- Cart + summary -->
          <div
            class="mt-12 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]"
            in:fade={{ duration: 300, delay: 120 }}
          >
            <!-- Items -->
            <section class="space-y-8">
              {#each cart as item, i (item.name)}
                <article
                  class="group relative overflow-hidden rounded-3xl border border-slate-600/70 bg-slate-800/80 shadow-[0_35px_70px_-30px_rgba(56,189,248,0.45)] transition hover:border-emerald-300/60 hover:shadow-[0_45px_90px_-35px_rgba(56,189,248,0.6)] card-appear"
                  in:fly={{ y: 25, duration: 300, delay: 80 + i * 60 }}
                >
                  <div
                    class="absolute inset-0 bg-gradient-to-r from-slate-900/0 via-slate-900/20 to-slate-900/0 opacity-0 transition group-hover:opacity-100"
                  ></div>

                  <div class="relative flex flex-col gap-8 p-6 sm:flex-row sm:p-8">
                    <div
                      class="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-600/70 bg-slate-900/70 sm:w-48 lg:w-56"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    <div class="flex flex-1 flex-col justify-between gap-6">
                      <div class="space-y-3">
                        <div class="flex flex-wrap items-center gap-3">
                          <span
                            class="rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200"
                          >
                            {item.brand}
                          </span>
                          <span class="text-xs sm:text-sm text-slate-300 line-clamp-2">
                            {item.spec}
                          </span>
                        </div>
                        <h2
                          class="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white"
                        >
                          {item.name}
                        </h2>
                      </div>

                      <div
                        class="flex flex-wrap items-center justify-between gap-6 border-t border-white/5 pt-4"
                      >
                        <div class="flex flex-wrap items-center gap-4">
                          <p
                            class="text-2xl sm:text-3xl font-black tracking-wide text-emerald-300"
                          >
                            {formatPrice(item.price)}
                          </p>
                          <div
                            class="flex items-center rounded-full border border-white/10 bg-slate-900/60 text-slate-100"
                          >
                            <button
                              class="h-9 w-9 rounded-full text-lg transition hover:bg-white/10"
                              type="button"
                              on:click={() => decrementQuantity(item.name)}
                              aria-label={`Decrease ${item.name} quantity`}
                            >
                              −
                            </button>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              aria-label={`Quantity for ${item.name}`}
                              on:change={(e) =>
                                updateQuantity(
                                  item.name,
                                  +e.currentTarget.value
                                )
                              }
                              class="w-14 bg-transparent text-center text-sm font-semibold outline-none"
                            />
                            <button
                              class="h-9 w-9 rounded-full text-lg transition hover:bg-white/10"
                              type="button"
                              on:click={() => incrementQuantity(item.name)}
                              aria-label={`Increase ${item.name} quantity`}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <button
                          class="flex items-center gap-2 text-xs sm:text-sm font-semibold text-red-400 transition hover:text-red-300"
                          type="button"
                          on:click={() => removeFromCart(item.name)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="2.2"
                            stroke="currentColor"
                            class="h-4 w-4"
                            aria-hidden="true"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              {/each}
            </section>

            <!-- Summary -->
            <aside
              class="h-fit space-y-6 rounded-3xl border border-slate-600/70 bg-slate-900/95 p-8 shadow-[0_35px_80px_-35px_rgba(56,189,248,0.6)] backdrop-blur lg:sticky lg:top-24 soft-float card-appear"
              in:fly={{ x: 30, duration: 350, delay: 200 }}
            >
              <div class="space-y-1 text-left">
                <span
                  class="text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-300"
                >
                  Order summary
                </span>
                <h2 class="text-3xl font-bold text-white">Your total</h2>
                <p class="text-xs text-slate-400">
                  Shipping is free on all GameTech gaming laptops.
                </p>
              </div>

              <div class="space-y-4 text-sm text-slate-300">
                <div class="flex items-center justify-between">
                  <span
                    >Subtotal ({itemCount}
                    {itemCount === 1 ? ' unit' : ' units'})</span
                  >
                  <span class="font-semibold text-slate-100">
                    {formatPrice(total)}
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span>Shipping</span>
                  <span class="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    {shippingLabel}
                  </span>
                </div>
              </div>

              <div class="border-t border-white/10 pt-4 text-left">
                <p class="text-sm text-slate-300">Grand total</p>
                <p class="text-3xl font-black text-emerald-300">
                  {formatPrice(total)}
                </p>
                <p class="mt-2 text-xs text-slate-400">
                  You’ll confirm your contact details and delivery information on the checkout page.
                </p>
              </div>

              <button
                on:click={proceedToCheckout}
                class="w-full rounded-2xl bg-emerald-500 px-6 py-4 text-base font-semibold text-slate-950 shadow shadow-emerald-400/40 transition hover:bg-emerald-400 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-300 btn-pulse"
              >
                Proceed to checkout
              </button>
              <button
                on:click={clearCart}
                class="w-full rounded-2xl border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 transition hover:border-red-400/70 hover:text-red-200"
                type="button"
              >
                Clear cart
              </button>

              <div class="mt-2 space-y-1 text-[11px] text-slate-400">
                <p>✔ All items are gaming laptops only.</p>
                <p>✔ You can still edit your cart on the checkout page.</p>
              </div>
            </aside>
          </div>
        {/if}
      </div>
    </main>
  </div>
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

  /* subtle floating animation for summary card */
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

  /* entry animation for cards / panels */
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

  /* pulsing effect for checkout button */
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
</style>
