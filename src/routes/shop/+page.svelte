<script lang="ts">
  // --- Data Types ---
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
  };

  // --- Props from +page.server.ts ---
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

  // --- LocalStorage Cart Logic ---
  function addToCart(laptop: Laptop) {
    const raw = localStorage.getItem('cart');
    let cart = raw ? JSON.parse(raw) : [];

    const match = cart.find((item: Laptop & { quantity: number }) => item.name === laptop.name);
    if (match) {
      match.quantity += 1;
    } else {
      cart.push({ ...laptop, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    // 🎯 Trigger success modal instead of alert
    showModal = true;
    modalTitle = 'SUCCESS!';
    modalMessage = `${laptop.name} added to cart.`;
  }

  // --- Navbar Toggle ---
  let isMenuOpen = false;
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }

  // --- Success Modal State ---
  let showModal = false;
  let modalTitle = '';
  let modalMessage = '';

  const closeModal = () => (showModal = false);
</script>

<!-- 🧭 HEADER -->
<header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-4 border-blue-600 text-gray-900 shadow-xl">
  <div class="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
    <a href="/" class="text-4xl lg:text-5xl font-extrabold tracking-widest text-blue-700 hover:text-blue-900 transition-all">
      <span class="text-green-500">GAME</span>STORE
    </a>

    <nav class="hidden md:flex gap-10 items-center text-xl font-semibold">
      <a href="/homepage">Home</a>
      <a href="/shop" class="text-blue-700 font-bold border-b-4 border-blue-600 pb-1">Shop</a>
      <a href="/cart">Cart</a>
      <a href="/orders">Orders</a>
      <a href="/profile">Profile</a>
    </nav>

    <p class="hidden md:block text-gray-600 text-xl font-medium">
      Welcome, <span class="text-green-600 font-extrabold">{data.user.username}</span>
    </p>

    <button on:click={toggleMenu} class="md:hidden text-4xl text-blue-600 hover:text-gray-900 transition">
      {#if isMenuOpen}
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" />
        </svg>
      {:else}
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      {/if}
    </button>
  </div>

  {#if isMenuOpen}
    <div class="md:hidden bg-white/95 pb-4 border-t border-gray-200 shadow-inner">
      <nav class="flex flex-col gap-1 p-4 text-xl font-semibold">
        <a href="/homepage">Home</a>
        <a href="/shop" class="text-blue-700 bg-blue-100/50 rounded-lg font-bold">Shop</a>
        <a href="/cart">Cart</a>
        <a href="/orders">Orders</a>
        <a href="/profile">Profile</a>
      </nav>
    </div>
  {/if}
</header>

<!-- 🛒 MAIN SHOP GRID -->
<main class="min-h-screen bg-gray-50 text-gray-900 px-6 sm:px-12 py-16 lg:py-20 relative overflow-hidden">
  <div class="max-w-7xl mx-auto">
    <h1 class="text-6xl lg:text-7xl font-extrabold text-center text-blue-700 mb-8 tracking-tighter">
      Unleash Your Power <span class="text-green-500">⚡</span>
    </h1>
    <p class="text-center text-gray-700 text-2xl mb-20">
      Explore our <span class="text-blue-700 font-bold">elite gaming laptops</span> — built for domination.
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
      {#each data.laptops as laptop (laptop.name)}
        <div class="group bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-2xl hover:shadow-blue-400/30 transition-all duration-300 hover:scale-[1.03] flex flex-col">
          <div class="relative w-full h-72 overflow-hidden">
            <img src={laptop.image} alt={laptop.name} class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>

          <div class="p-8 flex flex-col flex-grow">
            <p class="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">{laptop.brand}</p>
            <h3 class="text-2xl font-extrabold mb-3 text-gray-900">{laptop.name}</h3>
            <p class="text-lg text-gray-600 mb-6 flex-grow">{laptop.spec}</p>
            <p class="text-3xl font-black text-green-600 mb-6">{formatPrice(laptop.price)}</p>

            <button
              on:click={() => addToCart(laptop)}
              class="w-full rounded-xl bg-blue-600 text-white py-4 text-xl font-bold uppercase tracking-widest transition-all hover:bg-blue-700 shadow-lg active:scale-95"
            >
              Add to Cart 🛒
            </button>
          </div>
        </div>
      {/each}
    </div>
  </div>
</main>

<!-- ✅ SUCCESS MODAL -->
{#if showModal}
  <div class="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
    <div class="bg-white rounded-3xl shadow-2xl px-10 py-8 max-w-sm w-full text-center">
      <div class="flex flex-col items-center space-y-4">
        <div class="bg-green-100 p-4 rounded-full text-green-600 text-4xl">✅</div>
        <h2 class="text-3xl font-extrabold text-green-600">{modalTitle}</h2>
        <p class="text-gray-700 text-lg">{modalMessage}</p>
        <button
          on:click={closeModal}
          class="mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-full text-lg shadow-md transition-all"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  </div>
{/if}

<footer class="bg-gray-800 text-gray-300 mt-20">
  <div class="px-6 py-12 text-center text-xl font-medium max-w-7xl mx-auto">
    <p class="text-blue-400 font-bold mb-2">Thank you for shopping at GameStore!</p>
    <p class="text-gray-400 text-lg">© {new Date().getFullYear()} GameStore. All Rights Reserved.</p>
  </div>
</footer>
