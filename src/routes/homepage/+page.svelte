<script lang="ts">
  import { fade, fly } from 'svelte/transition';
  import { goto } from '$app/navigation';

  type User = {
    id: string;
    username: string;
    isAdmin?: boolean;
  };

  type Laptop = {
    name: string;
    model: string;
    processor: string;
    gpu: string;
    ram: string;
    storage: string;
    display: string;
    price: number; // Price in USD
    image: string;
    description: string;
  };

  // data from +page.server.ts
  export let data: {
    user: User | null;
  };

  let mobileMenuOpen = false;

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function formatPrice(usdPrice: number): string {
    const exchangeRate = 58.83; // PH Peso rate
    const phpPrice = Math.round(usdPrice * exchangeRate);
    return `₱${phpPrice.toLocaleString()}`;
  }

  // ✅ Add to localStorage cart, then go to /cart
  function addToCart(laptop: Laptop) {
    const raw = localStorage.getItem('cart');
    const cart = raw ? JSON.parse(raw) : [];

    const existing = cart.find(
      (item: Laptop & { quantity: number }) => item.name === laptop.name
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...laptop, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    // 👉 go to /cart after adding
    goto('/cart');
  }

  const topLaptops: Laptop[] = [
    {
      name: 'ROG Strix G16',
      model: 'G614JZ-IS74',
      processor: 'Intel Core i7-13650HX (14-Core)',
      gpu: 'NVIDIA GeForce RTX 4050 (6GB GDDR6)',
      ram: '16GB DDR5 4800MHz',
      storage: '512GB PCIe 4.0 NVMe SSD',
      display: '16-inch FHD+ (1920x1200), 165Hz, G-SYNC',
      price: 1499,
      image: 'https://cdn.mos.cms.futurecdn.net/8W6H45ceJ95j2MCpcujviS-1200-80.jpg',
      description:
        'A responsive mid-range gaming laptop built for high-refresh competitive shooters and daily use.'
    },
    {
      name: 'Predator Helios 300',
      model: 'PH315-54-760S',
      processor: 'Intel Core i7-11800H (8-Core)',
      gpu: 'NVIDIA GeForce RTX 3060 (6GB GDDR6)',
      ram: '16GB DDR4 3200MHz',
      storage: '1TB PCIe NVMe SSD',
      display: '15.6-inch QHD (2560x1440), 165Hz, 3ms response',
      price: 1399,
      image: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6428/6428255cv1d.jpg',
      description:
        'Smooth performance, strong cooling, and a sharp display for serious gaming sessions.'
    },
    {
      name: 'Legion 7i',
      model: '82WR0000US',
      processor: 'Intel Core i9-13900HX (24-Core)',
      gpu: 'NVIDIA GeForce RTX 4080 (12GB GDDR6X)',
      ram: '32GB DDR5 5600MHz',
      storage: '1TB Gen4 NVMe SSD',
      display: '16-inch WQXGA (2560x1600), 240Hz, 3ms, G-SYNC',
      price: 2199,
      image: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575387ld.jpg',
      description:
        'A flagship gaming laptop for max FPS, content creation, and heavy multitasking.'
    }
  ];
</script>

<!-- lighter overall background, still "dark mode" -->
<div class="relative min-h-screen overflow-hidden bg-slate-900 text-slate-100">
  <!-- glowing background, now gently animated -->
  <div
    class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.25),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(45,212,191,0.2),_transparent_55%)] bg-drift"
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
            class="text-blue-300 underline underline-offset-4"
          >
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
            class="block rounded-lg bg-blue-500/25 px-3 py-2 text-blue-100"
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
    <main class="flex-1">
      <!-- HERO -->
      <section
        class="relative overflow-hidden border-b border-slate-700 px-6 py-20 sm:py-28"
      >
        <div class="absolute inset-0">
          <img
            src="https://cdn.mos.cms.futurecdn.net/EE7JNKVDrEisAC4HsUzAb8.jpg"
            alt="High-end gaming setup"
            class="h-full w-full object-cover opacity-25"
          />
          <div
            class="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/75"
          ></div>
        </div>

        <div
          class="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-10 text-center md:flex-row md:text-left"
        >
          <div
            class="flex-1 animate-fadeInUp float-up-down"
            in:fly={{ y: 20, duration: 260, delay: 60 }}
          >
            <p
              class="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-200 shadow-sm shadow-emerald-500/30 badge-glow"
            >
              Gaming laptop shop
              <span
                class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300"
              ></span>
            </p>

            <h1
              class="mt-4 text-4xl font-black leading-tight text-slate-50 sm:text-5xl lg:text-6xl"
            >
              Powerful gaming laptops,
              <span class="text-emerald-300">ready to play.</span>
            </h1>
            <p class="mt-4 max-w-xl text-base text-slate-200 sm:text-lg">
              GameTech is focused only on selling gaming laptops. No office machines, no random
              gadgets — just builds that give you smooth FPS, fast load times, and stable performance.
            </p>

            <div class="mt-8 flex flex-wrap gap-4">
              <a
                href="/shop"
                class="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-blue-500/40 transition hover:bg-blue-400 hover:translate-y-0.5 btn-pulse"
              >
                Shop gaming laptops
                <span class="text-lg">→</span>
              </a>
              <a
                href="/about"
                class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-100 hover:border-blue-400/60 hover:text-blue-200 hover:bg-white/10 transition"
              >
                About Us
              </a>
            </div>
          </div>

          <!-- floating hero side card -->
          <div
            class="flex-1 max-w-md space-y-5 rounded-3xl border border-slate-600/70 bg-slate-800/80 p-6 shadow-[0_35px_70px_-35px_rgba(59,130,246,0.7)] backdrop-blur soft-float"
            in:fly={{ x: 30, duration: 260, delay: 140 }}
          >
            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
              Welcome to GameTech
            </p>
            <p class="text-sm text-slate-200">
              Every laptop here is chosen for real gameplay. Strong processors, modern GPUs, and
              fast storage so your games feel smooth, not laggy.
            </p>

            <div class="mt-4 grid gap-4 sm:grid-cols-2">
              <div
                class="rounded-2xl border border-slate-600/70 bg-slate-800/80 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg info-pop"
              >
                <p class="text-[11px] uppercase tracking-[0.26em] text-blue-200">
                  Shop focus
                </p>
                <p class="mt-2 text-sm text-slate-100">
                  We focus only on gaming laptops so it’s easier to pick a good setup.
                </p>
              </div>
              <div
                class="rounded-2xl border border-slate-600/70 bg-slate-800/80 p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg info-pop"
              >
                <p class="text-[11px] uppercase tracking-[0.26em] text-blue-200">
                  Simple process
                </p>
                <p class="mt-2 text-sm text-slate-100">
                  Add a laptop to your cart, go to checkout, and track your orders from your account.
                </p>
              </div>
            </div>

            <p class="text-xs text-slate-300">
              Scroll down to see some highlighted gaming laptops, or visit the shop page to view the full list.
            </p>
          </div>
        </div>
      </section>

      <!-- FEATURED LAPTOPS -->
      <section
        class="mx-auto max-w-7xl px-6 py-16"
        in:fly={{ y: 20, duration: 260, delay: 80 }}
      >
        <h2
          class="text-center text-3xl font-extrabold tracking-tight text-blue-100 sm:text-4xl"
        >
          Featured gaming laptops
        </h2>
        <p
          class="mt-3 text-center text-sm text-slate-200 sm:text-base max-w-2xl mx-auto"
        >
          Popular picks from our collection — strong graphics, fast SSDs, and cooling ready for long gaming sessions.
        </p>

        <div
          class="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {#each topLaptops as laptop (laptop.name)}
            <article
              class="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-600/70 bg-slate-800/80 p-6 shadow-[0_35px_70px_-35px_rgba(59,130,246,0.6)] transition duration-300 hover:border-emerald-300/70 hover:shadow-[0_45px_90px_-40px_rgba(16,185,129,0.8)] hover:-translate-y-1.5 card-appear"
            >
              <div class="relative mb-6 h-56 overflow-hidden rounded-2xl">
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
                  class="absolute left-4 top-4 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200"
                >
                  {laptop.model}
                </div>
              </div>

              <h3 class="text-xl font-semibold text-slate-50">
                {laptop.name}
              </h3>
              <p class="mt-2 text-sm text-slate-200">
                {laptop.description}
              </p>

              <div
                class="mt-4 rounded-2xl border border-slate-600/70 bg-slate-800/80 p-4"
              >
                <p class="text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-200">
                  Key specs
                </p>
                <ul class="mt-3 space-y-1.5 text-xs text-slate-200">
                  <li>
                    <span class="font-semibold text-slate-50">CPU:</span>
                    {laptop.processor}
                  </li>
                  <li>
                    <span class="font-semibold text-slate-50">GPU:</span>
                    {laptop.gpu}
                  </li>
                  <li>
                    <span class="font-semibold text-slate-50">RAM:</span>
                    {laptop.ram}
                  </li>
                  <li>
                    <span class="font-semibold text-slate-50">Storage:</span>
                    {laptop.storage}
                  </li>
                  <li>
                    <span class="font-semibold text-slate-50">Display:</span>
                    {laptop.display}
                  </li>
                </ul>
              </div>

              <div class="mt-5 flex items-end justify-between gap-3">
                <div>
                  <p class="text-xs uppercase tracking-[0.25em] text-slate-400">
                    Starting at
                  </p>
                  <p class="text-3xl font-extrabold text-emerald-300">
                    {formatPrice(laptop.price)}
                  </p>
                  <p class="text-xs text-slate-500 line-through">
                    ${laptop.price.toLocaleString()}
                  </p>
                </div>

                <button
                  type="button"
                  on:click={() => addToCart(laptop)}
                  class="rounded-full bg-emerald-400/90 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-950 shadow shadow-emerald-500/40 transition hover:bg-emerald-300 hover:-translate-y-0.5 btn-pulse"
                >
                  Add to cart
                </button>
              </div>
            </article>
          {/each}
        </div>
      </section>

      <!-- WHY GAMETECH -->
      <section
        class="border-t border-slate-700 bg-slate-900/95 px-6 py-16"
        in:fly={{ y: 15, duration: 260, delay: 80 }}
      >
        <div class="mx-auto max-w-7xl">
          <h2
            class="text-center text-3xl font-extrabold tracking-tight text-red-300 sm:text-4xl"
          >
            Why buy your gaming laptop from GameTech?
          </h2>
          <p
            class="mt-3 text-center text-sm text-slate-200 sm:text-base max-w-2xl mx-auto"
          >
            Our whole site is focused on gaming laptops, so every model is chosen with performance and value in mind.
          </p>

          <div
            class="mt-10 grid grid-cols-1 gap-8 text-center md:grid-cols-3"
          >
            <div
              class="rounded-3xl border border-slate-600/70 bg-slate-800/85 p-8 shadow-[0_30px_70px_-35px_rgba(248,113,113,0.65)] transition hover:border-red-400/70 hover:-translate-y-1.5 hover:shadow-[0_40px_90px_-40px_rgba(248,113,113,0.9)] card-appear"
            >
              <div class="mb-4 text-5xl text-red-300">⚡</div>
              <h3 class="text-lg font-semibold text-slate-50">
                Performance-first picks
              </h3>
              <p class="mt-2 text-sm text-slate-200">
                We look at real in-game performance, not just marketing, so your laptop can handle modern titles comfortably.
              </p>
            </div>
            <div
              class="rounded-3xl border border-slate-600/70 bg-slate-800/85 p-8 shadow-[0_30px_70px_-35px_rgba(248,113,113,0.65)] transition hover:border-red-400/70 hover:-translate-y-1.5 hover:shadow-[0_40px_90px_-40px_rgba(248,113,113,0.9)] card-appear"
            >
              <div class="mb-4 text-5xl text-red-300">🛡️</div>
              <h3 class="text-lg font-semibold text-slate-50">
                Clear warranty support
              </h3>
              <p class="mt-2 text-sm text-slate-200">
                We keep things simple with clear warranty details, so you know exactly how your laptop is protected.
              </p>
            </div>
            <div
              class="rounded-3xl border border-slate-600/70 bg-slate-800/85 p-8 shadow-[0_30px_70px_-35px_rgba(248,113,113,0.65)] transition hover:border-red-400/70 hover:-translate-y-1.5 hover:shadow-[0_40px_90px_-40px_rgba(248,113,113,0.9)] card-appear"
            >
              <div class="mb-4 text-5xl text-red-300">🛠️</div>
              <h3 class="text-lg font-semibold text-slate-50">
                Honest buying advice
              </h3>
              <p class="mt-2 text-sm text-slate-200">
                Not sure what to choose? Start with your favorite games and your budget and we’ll help you match the right specs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA STRIP -->
      <section class="border-t border-slate-700 bg-blue-600/95 py-16">
        <div class="mx-auto max-w-4xl px-6 text-center float-up-down">
          <h2
            class="text-3xl font-extrabold text-white sm:text-4xl"
          >
            Ready to upgrade your gaming laptop?
          </h2>
          <p class="mt-3 text-base text-blue-100 sm:text-lg">
            Explore our collection, add a laptop to your cart, and finish checkout when you’re ready. Your next upgrade is one step away.
          </p>
          <a
            href="/shop"
            class="mt-8 inline-flex items-center justify-center rounded-full bg-red-500 px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-red-500/40 transition hover:bg-red-400 hover:-translate-y-0.5 btn-pulse"
          >
            Shop gaming laptops now
          </a>
        </div>
      </section>
    </main>

    <!-- FOOTER (updated content) -->
    <footer class="border-t border-slate-700 bg-slate-900/95 py-10">
      <div class="mx-auto max-w-7xl px-6 text-sm text-slate-300">
        <div class="grid grid-cols-2 gap-10 pb-8 md:grid-cols-4">
          <!-- Brand -->
          <div>
            <h4 class="text-base font-semibold text-blue-200">
              GameTech
            </h4>
            <ul class="mt-3 space-y-2">
              <li>
                <a href="/about" class="hover:text-slate-50 transition-colors">
                  About this project
                </a>
              </li>
              <li>
                <span class="text-xs text-slate-400">
                  Demo gaming laptop shop built for learning and presentation.
                </span>
              </li>
            </ul>
          </div>

          <!-- Help -->
          <div>
            <h4 class="text-base font-semibold text-blue-200">
              Help
            </h4>
            <ul class="mt-3 space-y-2">
              <li>
                <a href="/support" class="hover:text-slate-50 transition-colors">
                  Contact / Support
                </a>
              </li>
              <li>
                <a href="/faq" class="hover:text-slate-50 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <!-- Store -->
          <div>
            <h4 class="text-base font-semibold text-blue-200">
              Store
            </h4>
            <ul class="mt-3 space-y-2">
              <li>
                <a href="/shop" class="hover:text-slate-50 transition-colors">
                  Gaming laptops
                </a>
              </li>
              <li>
                <a href="/orders" class="hover:text-slate-50 transition-colors">
                  Track your orders
                </a>
              </li>
              <li>
                <a href="/cart" class="hover:text-slate-50 transition-colors">
                  View cart
                </a>
              </li>
            </ul>
          </div>

          <!-- Developer / info -->
          <div>
            <h4 class="text-base font-semibold text-blue-200">
              Developer
            </h4>
            <p class="mt-3 text-xs text-slate-400">
              Frontend prototype for a gaming laptop e-commerce experience.
            </p>
            <p class="mt-2 text-xs text-slate-400">
              Created by:
              <span class="text-slate-100 font-semibold">John jeb lacaden</span>
            </p>
            <p class="mt-1 text-xs text-slate-400">
              Email:
              <span class="text-slate-100">lacadenjohnjeb@gmail.com</span>
            </p>
          </div>
        </div>

        <div class="border-t border-slate-700 pt-4 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} GameTech. All rights reserved.
          <span class="block mt-1 text-[11px] italic text-slate-500">
            The right gaming laptop turns every match into a chance to win.
          </span>
        </div>
      </div>
    </footer>
  </div>
</div>

<style>
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fadeInUp {
    animation: fadeInUp 1s ease-out;
  }

  /* subtle floating effect for the hero card (faster) */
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
    animation: softFloat 4s ease-in-out infinite;
  }

  /* global up–down float */
  @keyframes floatUpDown {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-8px);
    }
  }

  .float-up-down {
    animation: floatUpDown 3s ease-in-out infinite;
  }

  /* slow breathing background */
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
    animation: bgDrift 10s ease-in-out infinite;
  }

  /* glowing CTA buttons (no transform so it doesn't fight hover translate) */
  @keyframes buttonPulse {
    0%,
    100% {
      box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.5);
    }
    50% {
      box-shadow: 0 0 25px 0 rgba(59, 130, 246, 0.9);
    }
  }

  .btn-pulse {
    animation: buttonPulse 1.6s ease-in-out infinite;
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
    animation: cardAppear 0.5s ease-out;
  }

  /* little glow on the hero badge */
  @keyframes badgeGlow {
    0%,
    100% {
      box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.4);
    }
    50% {
      box-shadow: 0 0 18px 0 rgba(52, 211, 153, 0.8);
    }
  }

  .badge-glow {
    animation: badgeGlow 2s ease-in-out infinite;
  }

  /* small scale pop for info boxes */
  @keyframes infoPop {
    0%,
    100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.02);
    }
  }

  .info-pop {
    animation: infoPop 4s ease-in-out infinite;
  }
</style>
