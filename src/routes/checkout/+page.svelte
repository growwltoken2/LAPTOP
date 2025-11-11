<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, fly, scale } from 'svelte/transition';

  let fullName = '';
  let address = '';
  let city = '';
  let postalCode = '';
  let email = '';
  let phoneNumber = '';
  let paymentMethod: 'GCash' | 'Card' | 'Cash on Delivery' = 'GCash';

  // Extra fields for payment methods
  let gcashNumber = '';
  let cardName = '';
  let cardNumber = '';
  let cardExpiry = '';
  let cardCvv = '';

  type CartItem = {
    name: string;
    price: number; // USD
    quantity: number;
  };

  let cart: CartItem[] = [];
  let mobileMenuOpen = false;

  const usdToPhp = 56;
  const formatPricePhp = (usd: number) =>
    `₱${Math.round(usd * usdToPhp).toLocaleString('en-US')}`;

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  onMount(() => {
    try {
      const raw = localStorage.getItem('cart');
      const parsed = raw ? JSON.parse(raw) : [];

      cart = Array.isArray(parsed)
        ? parsed.filter(
            (item) =>
              item &&
              typeof item.name === 'string' &&
              typeof item.price === 'number' &&
              typeof item.quantity === 'number'
          )
        : [];
    } catch (e) {
      console.error('Failed to parse cart from localStorage', e);
      cart = [];
    }
  });

  const totalUsd = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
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
      in:fly={{ y: -20, duration: 300 }}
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
          <a href="/homepage" class="hover:text-blue-300 transition-colors">Home</a>
          <a href="/shop" class="hover:text-blue-300 transition-colors">Shop</a>
          <a href="/cart" class="hover:text-blue-300 transition-colors">Cart</a>
          <a href="/orders" class="hover:text-blue-300 transition-colors">Orders</a>
          <a href="/profile" class="hover:text-blue-300 transition-colors">Profile</a>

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
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? '✖' : '☰'}
        </button>
      </div>

      <!-- mobile menu -->
      {#if mobileMenuOpen}
        <div
          class="space-y-2 border-t border-white/10 bg-slate-900 px-6 pb-5 pt-4 text-sm font-medium text-slate-100 md:hidden"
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
              class="mt-2 w-full rounded-lg border border-red-400/40 bg-gradient-to-r from-red-600 to-pink-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:brightness-110"
            >
              Logout
            </button>
          </form>
        </div>
      {/if}
    </nav>

    <!-- MAIN -->
    <main
      class="flex-1 px-6 py-12 md:py-16"
      in:fade={{ duration: 350 }}
    >
      <!-- header -->
      <div
        class="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center"
        in:fly={{ y: 20, duration: 300, delay: 60 }}
      >
        <span
          class="rounded-full border border-blue-400/40 bg-blue-500/15 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-200 badge-glow"
        >
          Secure checkout
        </span>
        <h1
          class="text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
        >
          Complete your gaming laptop order
        </h1>
        <p class="max-w-2xl text-sm text-slate-200 sm:text-base">
          Fill in your details, choose your payment method, and review your order.
          All payments are handled securely — no office laptops here, only gaming builds.
        </p>
      </div>

      <!-- form + summary -->
      <div
        class="mx-auto mt-12 grid max-w-6xl gap-10 lg:grid-cols-[1.15fr,1fr]"
        in:fade={{ duration: 300, delay: 120 }}
      >
        <!-- CHECKOUT FORM -->
        <form
          method="POST"
          action="?/placeOrder"
          class="relative overflow-hidden rounded-3xl border border-slate-600/70 bg-slate-800/85 shadow-[0_35px_70px_-35px_rgba(56,189,248,0.65)] backdrop-blur card-appear"
          in:fly={{ y: 25, duration: 300, delay: 140 }}
        >
          <div
            class="absolute right-8 top-8 hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-300 sm:flex"
          >
            <span class="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>
            <span>Protected</span>
          </div>

          <div class="space-y-10 px-6 py-8 sm:px-10 sm:py-12">
            <!-- step indicator -->
            <div class="grid gap-3 sm:grid-cols-3">
              <div
                class="rounded-xl border border-slate-600/80 bg-slate-900/80 px-4 py-3 text-left"
              >
                <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                  Step 1
                </p>
                <p class="mt-1 text-sm font-semibold text-slate-50">Information</p>
              </div>
              <div
                class="rounded-xl border border-emerald-400/60 bg-emerald-500/15 px-4 py-3 text-left shadow"
              >
                <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  Step 2
                </p>
                <p class="mt-1 text-sm font-semibold text-slate-50">
                  Payment &amp; Review
                </p>
              </div>
              <div
                class="rounded-xl border border-slate-600/80 bg-slate-900/80 px-4 py-3 text-left"
              >
                <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-300">
                  Step 3
                </p>
                <p class="mt-1 text-sm font-semibold text-slate-50">
                  Confirmation
                </p>
              </div>
            </div>

            <!-- contact details -->
            <section class="space-y-6">
              <header>
                <h2 class="text-left text-xl font-semibold text-slate-50">
                  Contact details
                </h2>
                <p class="text-left text-sm text-slate-300">
                  We use this information for your receipt and delivery updates.
                </p>
              </header>

              <div class="grid gap-5 sm:grid-cols-2">
                <div class="space-y-2 text-left">
                  <label
                    for="fullName"
                    class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300"
                  >
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    bind:value={fullName}
                    required
                    placeholder="Alex Mercer"
                    class="w-full rounded-xl border border-slate-600/80 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                  />
                </div>

                <div class="space-y-2 text-left">
                  <label
                    for="phoneNumber"
                    class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300"
                  >
                    Phone number
                  </label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    bind:value={phoneNumber}
                    required
                    placeholder="(+63) 912 345 6789"
                    class="w-full rounded-xl border border-slate-600/80 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                  />
                </div>

                <div class="space-y-2 text-left sm:col-span-2">
                  <label
                    for="email"
                    class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    bind:value={email}
                    required
                    placeholder="alex@example.com"
                    class="w-full rounded-xl border border-slate-600/80 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                  />
                </div>

                <div class="space-y-2 text-left">
                  <label
                    for="postalCode"
                    class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300"
                  >
                    Postal code
                  </label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    bind:value={postalCode}
                    required
                    placeholder="1000"
                    class="w-full rounded-xl border border-slate-600/80 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                  />
                </div>

                <div class="space-y-2 text-left sm:col-span-2">
                  <label
                    for="address"
                    class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300"
                  >
                    Street address
                  </label>
                  <input
                    id="address"
                    name="address"
                    bind:value={address}
                    required
                    placeholder="123 Cyber Avenue"
                    class="w-full rounded-xl border border-slate-600/80 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                  />
                </div>

                <div class="space-y-2 text-left">
                  <label
                    for="city"
                    class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300"
                  >
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    bind:value={city}
                    required
                    placeholder="Makati"
                    class="w-full rounded-xl border border-slate-600/80 bg-slate-950/80 px-4 py-3 text-sm text-slate-50 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                  />
                </div>
              </div>
            </section>

            <!-- payment (cards + extra fields) -->
            <section class="space-y-6">
              <header
                class="flex flex-col gap-2 text-left sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <h2 class="text-xl font-semibold text-slate-50">
                    Payment preference
                  </h2>
                  <p class="text-sm text-slate-300">
                    Tap a method and fill in any extra details needed.
                  </p>
                </div>
                <div
                  class="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300"
                >
                  <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
                  <span>Instant confirmation</span>
                </div>
              </header>

              <!-- payment method cards -->
              <div class="grid gap-4 sm:grid-cols-3">
                <!-- GCash -->
                <button
                  type="button"
                  on:click={() => (paymentMethod = 'GCash')}
                  class={
                    'flex h-full flex-col items-start gap-2 rounded-2xl border px-4 py-3 text-left text-sm transition ' +
                    (paymentMethod === 'GCash'
                      ? 'border-emerald-400 bg-emerald-500/10 shadow-[0_18px_40px_-24px_rgba(16,185,129,0.8)]'
                      : 'border-slate-600/80 hover:border-emerald-400/70 hover:bg-emerald-500/10 hover:shadow-[0_18px_40px_-24px_rgba(16,185,129,0.8)]')
                  }
                >
                  <div class="flex items-center gap-2">
                    <span class="text-lg">📱</span>
                    <span class="font-semibold">GCash</span>
                  </div>
                  <p class="text-xs text-slate-300">
                    Quick payment using your mobile wallet.
                  </p>
                  {#if paymentMethod === 'GCash'}
                    <span class="mt-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200">
                      Selected
                    </span>
                  {/if}
                </button>

                <!-- Card -->
                <button
                  type="button"
                  on:click={() => (paymentMethod = 'Card')}
                  class={
                    'flex h-full flex-col items-start gap-2 rounded-2xl border px-4 py-3 text-left text-sm transition ' +
                    (paymentMethod === 'Card'
                      ? 'border-blue-400 bg-blue-500/10 shadow-[0_18px_40px_-24px_rgba(59,130,246,0.8)]'
                      : 'border-slate-600/80 hover:border-blue-400/70 hover:bg-blue-500/10 hover:shadow-[0_18px_40px_-24px_rgba(59,130,246,0.8)]')
                  }
                >
                  <div class="flex items-center gap-2">
                    <span class="text-lg">💳</span>
                    <span class="font-semibold">Card</span>
                  </div>
                  <p class="text-xs text-slate-300">
                    Pay with credit or debit card.
                  </p>
                  {#if paymentMethod === 'Card'}
                    <span class="mt-1 rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-100">
                      Selected
                    </span>
                  {/if}
                </button>

                <!-- COD -->
                <button
                  type="button"
                  on:click={() => (paymentMethod = 'Cash on Delivery')}
                  class={
                    'flex h-full flex-col items-start gap-2 rounded-2xl border px-4 py-3 text-left text-sm transition ' +
                    (paymentMethod === 'Cash on Delivery'
                      ? 'border-purple-400 bg-purple-500/10 shadow-[0_18px_40px_-24px_rgba(168,85,247,0.8)]'
                      : 'border-slate-600/80 hover:border-purple-400/70 hover:bg-purple-500/10 hover:shadow-[0_18px_40px_-24px_rgba(168,85,247,0.8)]')
                  }
                >
                  <div class="flex items-center gap-2">
                    <span class="text-lg">🚚</span>
                    <span class="font-semibold">Cash on Delivery</span>
                  </div>
                  <p class="text-xs text-slate-300">
                    Pay in cash when your gaming laptop arrives.
                  </p>
                  {#if paymentMethod === 'Cash on Delivery'}
                    <span class="mt-1 rounded-full bg-purple-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-100">
                      Selected
                    </span>
                  {/if}
                </button>
              </div>

              <!-- method-specific info + EXTRA FIELDS -->
              <div aria-live="polite" class="space-y-4">
                {#if paymentMethod === 'GCash'}
                  <div
                    class="rounded-2xl border border-emerald-400/50 bg-emerald-500/5 p-4 text-xs text-emerald-100"
                    transition:fade={{ duration: 150 }}
                  >
                    <p class="font-semibold text-emerald-200">
                      GCash selected
                    </p>
                    <p class="mt-1">
                      After you place your order, you’ll receive a GCash reference and instructions.
                    </p>

                    <div class="mt-4 grid gap-4 sm:grid-cols-2">
                      <div class="space-y-1 text-left text-[11px] sm:col-span-2">
                        <label
                          for="gcashNumber"
                          class="font-semibold uppercase tracking-[0.2em]"
                        >
                          GCash number
                        </label>
                        <input
                          id="gcashNumber"
                          name="gcashNumber"
                          bind:value={gcashNumber}
                          required={paymentMethod === 'GCash'}
                          placeholder="09XX XXX XXXX"
                          class="w-full rounded-xl border border-emerald-400/60 bg-slate-950/80 px-3 py-2 text-xs text-emerald-50 placeholder:text-emerald-100/70 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                        />
                      </div>
                    </div>
                  </div>
                {:else if paymentMethod === 'Card'}
                  <div
                    class="rounded-2xl border border-blue-400/50 bg-blue-500/5 p-4 text-xs text-blue-100"
                    transition:fade={{ duration: 150 }}
                  >
                    <p class="font-semibold text-blue-100">
                      Card selected
                    </p>
                    <p class="mt-1">
                      Your card will be processed over a secure, encrypted connection.
                    </p>

                    <div class="mt-4 grid gap-4 sm:grid-cols-2">
                      <div class="space-y-1 text-left text-[11px] sm:col-span-2">
                        <label
                          for="cardName"
                          class="font-semibold uppercase tracking-[0.2em]"
                        >
                          Cardholder name
                        </label>
                        <input
                          id="cardName"
                          name="cardName"
                          bind:value={cardName}
                          required={paymentMethod === 'Card'}
                          placeholder="Name on card"
                          class="w-full rounded-xl border border-blue-400/60 bg-slate-950/80 px-3 py-2 text-xs text-blue-50 placeholder:text-blue-100/70 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400/60"
                        />
                      </div>

                      <div class="space-y-1 text-left text-[11px] sm:col-span-2">
                        <label
                          for="cardNumber"
                          class="font-semibold uppercase tracking-[0.2em]"
                        >
                          Card number
                        </label>
                        <input
                          id="cardNumber"
                          name="cardNumber"
                          bind:value={cardNumber}
                          required={paymentMethod === 'Card'}
                          maxlength="19"
                          placeholder="•••• •••• •••• ••••"
                          class="w-full rounded-xl border border-blue-400/60 bg-slate-950/80 px-3 py-2 text-xs text-blue-50 placeholder:text-blue-100/70 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400/60"
                        />
                      </div>

                      <div class="space-y-1 text-left text-[11px]">
                        <label
                          for="cardExpiry"
                          class="font-semibold uppercase tracking-[0.2em]"
                        >
                          Expiry (MM/YY)
                        </label>
                        <input
                          id="cardExpiry"
                          name="cardExpiry"
                          bind:value={cardExpiry}
                          required={paymentMethod === 'Card'}
                          placeholder="09/28"
                          class="w-full rounded-xl border border-blue-400/60 bg-slate-950/80 px-3 py-2 text-xs text-blue-50 placeholder:text-blue-100/70 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400/60"
                        />
                      </div>

                      <div class="space-y-1 text-left text-[11px]">
                        <label
                          for="cardCvv"
                          class="font-semibold uppercase tracking-[0.2em]"
                        >
                          CVV
                        </label>
                        <input
                          id="cardCvv"
                          name="cardCvv"
                          bind:value={cardCvv}
                          required={paymentMethod === 'Card'}
                          maxlength="4"
                          placeholder="***"
                          class="w-full rounded-xl border border-blue-400/60 bg-slate-950/80 px-3 py-2 text-xs text-blue-50 placeholder:text-blue-100/70 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400/60"
                        />
                      </div>
                    </div>
                  </div>
                {:else}
                  <div
                    class="rounded-2xl border border-purple-400/50 bg-purple-500/5 p-4 text-xs text-purple-100"
                    transition:fade={{ duration: 150 }}
                  >
                    <p class="font-semibold text-purple-100">
                      Cash on Delivery selected
                    </p>
                    <p class="mt-1">
                      Please prepare the exact amount when your gaming laptop arrives.
                      Our courier will confirm your details and payment.
                    </p>
                  </div>
                {/if}
              </div>
            </section>
          </div>

          <!-- submit area -->
          <div
            class="border-t border-slate-700 bg-slate-950/85 px-6 py-6 sm:px-10"
          >
            <!-- hidden fields: send JSON to server if you want -->
            <input
              type="hidden"
              name="customerInfo"
              value={JSON.stringify({
                fullName,
                address,
                city,
                postalCode,
                email,
                phoneNumber
              })}
            />
            <input
              type="hidden"
              name="cart"
              value={JSON.stringify(cart)}
            />
            <input
              type="hidden"
              name="paymentMethod"
              value={paymentMethod}
            />

            <button
              type="submit"
              class="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-6 py-4 text-lg font-semibold tracking-tight text-white shadow-lg transition hover:scale-[1.01] hover:shadow-blue-500/40 btn-pulse"
              transition:scale={{ start: 0.98, duration: 120 }}
            >
              <span
                class="absolute inset-0 -z-10 bg-white/10 opacity-0 transition group-hover:opacity-20"
              ></span>
              <span class="text-xl">✅</span>
              <span>Place order securely</span>
            </button>
          </div>
        </form>

        <!-- ORDER SUMMARY -->
        <aside
          class="space-y-6"
          in:fly={{ x: 30, duration: 350, delay: 200 }}
        >
          <div
            class="rounded-3xl border border-slate-600/70 bg-slate-800/90 p-8 shadow-xl backdrop-blur card-appear"
          >
            <header class="flex items-start justify-between gap-4">
              <div>
                <p class="text-[11px] uppercase tracking-[0.3em] text-blue-300">
                  Order summary
                </p>
                <h2 class="mt-2 text-2xl font-semibold text-slate-50">
                  Review your cart
                </h2>
              </div>
              <span
                class="rounded-full border border-emerald-400/60 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200"
              >
                {cart.length} item{cart.length === 1 ? '' : 's'}
              </span>
            </header>

            {#if cart.length > 0}
              <ul class="mt-6 space-y-4 divide-y divide-slate-600/50">
                {#each cart as item, i}
                  <li
                    class="flex items-start justify-between gap-4 pt-4 first:pt-0"
                    in:fly={{ y: 15, duration: 250, delay: 80 + i * 50 }}
                  >
                    <div>
                      <p class="text-sm font-semibold text-slate-50">
                        {item.name}
                      </p>
                      <p class="text-xs text-slate-300">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <span class="text-sm font-semibold text-emerald-300">
                      {formatPricePhp(item.price * item.quantity)}
                    </span>
                  </li>
                {/each}
              </ul>

              <div
                class="mt-6 space-y-3 rounded-2xl border border-slate-600/70 bg-slate-950/80 p-6"
              >
                <div class="flex justify-between text-sm text-slate-300">
                  <span>Subtotal</span>
                  <span>{formatPricePhp(totalUsd())}</span>
                </div>
                <div class="flex justify-between text-sm text-slate-300">
                  <span>Shipping</span>
                  <span class="text-emerald-300">FREE</span>
                </div>
                <div class="flex justify-between text-lg font-semibold text-slate-50">
                  <span>Total due</span>
                  <span>{formatPricePhp(totalUsd())}</span>
                </div>
              </div>
            {:else}
              <div
                class="mt-6 rounded-2xl border border-dashed border-slate-600/70 bg-slate-950/70 p-6 text-center text-sm text-slate-300"
              >
                <p>
                  Your cart is empty right now. Go back to the shop to add a gaming laptop first.
                </p>
              </div>
            {/if}
          </div>

          <div
            class="rounded-3xl border border-slate-600/70 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 p-6 backdrop-blur soft-float"
            in:fade={{ duration: 250, delay: 260 }}
          >
            <h3 class="text-lg font-semibold text-slate-50">Need help?</h3>
            <p class="mt-2 text-sm text-slate-200">
              If you have questions about your order or payment, contact our support:
              <a
                href="mailto:support@gametech.com"
                class="font-semibold text-blue-300 underline-offset-2 hover:underline"
                >support@gametech.com</a
              >
              or call
              <span class="font-semibold text-slate-50">(+63) 800 123 9000</span>.
            </p>
          </div>
        </aside>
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

  /* subtle floating animation for help card */
  @keyframes softFloat {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-6px);
    }
  }

  .soft-float {
    animation: softFloat 10s ease-in-out infinite;
  }

  /* entry animation for main cards */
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

  /* pulsing effect for primary submit button */
  @keyframes buttonPulse {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
    }
    50% {
      box-shadow: 0 0 24px 0 rgba(59, 130, 246, 0.9);
    }
  }

  .btn-pulse {
    animation: buttonPulse 1.8s ease-in-out infinite;
  }

  /* glowing badge on "Secure checkout" */
  @keyframes badgeGlow {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
    }
    50% {
      box-shadow: 0 0 16px 0 rgba(59, 130, 246, 0.85);
    }
  }

  .badge-glow {
    animation: badgeGlow 2.2s ease-in-out infinite;
  }
</style>
