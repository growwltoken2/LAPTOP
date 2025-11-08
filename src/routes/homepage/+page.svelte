<script lang="ts">
  import { enhance } from '$app/forms';
  export let data;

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

  let mobileMenuOpen = false;
  let showModal = false;
  let modalMessage = '';

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function formatPrice(usdPrice: number): string {
    const exchangeRate = 58.83; // Example PH Peso rate
    const phpPrice = Math.round(usdPrice * exchangeRate);
    return `₱${phpPrice.toLocaleString()}`;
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
      description: 'A powerful mid-range battlestation designed for high-refresh competitive play.',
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
      description: 'Reliable performance and aggressive cooling make it a true gaming workhorse.',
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
      description: 'The flagship model, offering maximum performance and a premium chassis design.',
    }
  ];
</script>

<div class="min-h-screen bg-gray-50 text-gray-900 font-sans relative overflow-x-hidden text-lg">

  
<div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/white-diamond.png')] opacity-20 pointer-events-none"></div>

  
<nav class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-2 border-blue-200 shadow-lg">
    <div class="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
      <a href="/" class="text-4xl font-extrabold text-blue-700 tracking-wider transition-colors duration-300 hover:text-blue-900">
        <span class="text-blue-500">G</span>ame<span class="text-red-600">T</span>ech
      </a>

      
<div class="hidden md:flex gap-10 items-center text-xl font-semibold">
        <a href="/homepage" class="text-gray-700 hover:text-blue-700 transition-colors duration-200 after:block after:scale-x-0 after:h-[3px] after:bg-blue-600 after:transition after:origin-left hover:after:scale-x-100">Home</a>
        <a href="/shop" class="text-gray-700 hover:text-blue-700 transition-colors duration-200 after:block after:scale-x-0 after:h-[3px] after:bg-blue-600 after:transition after:origin-left hover:after:scale-x-100">Shop</a>
        <a href="/cart" class="text-gray-700 hover:text-blue-700 transition-colors duration-200 after:block after:scale-x-0 after:h-[3px] after:bg-blue-600 after:transition after:origin-left hover:after:scale-x-100">Cart</a>
        <a href="/profile" class="text-gray-700 hover:text-blue-700 transition-colors duration-200 after:block after:scale-x-0 after:h-[3px] after:bg-blue-600 after:transition after:origin-left hover:after:scale-x-100">Profile</a>

        {#if data.user?.isAdmin}
          <a href="/dashboard" class="text-green-600 hover:text-green-800 font-bold transition-colors duration-200 border-2 border-green-400 px-4 py-2 rounded-lg hover:bg-green-100/50">Dashboard</a>
        {/if}

        <form action="?/logout" method="POST" use:enhance>
          <button
            type="submit"
            class="rounded-full bg-red-600 px-6 py-3 text-white font-bold text-lg shadow-md shadow-red-600/30 hover:bg-red-700 transition transform hover:scale-105 active:scale-100"
          >
            Logout
          </button>
        </form>
      </div>

      
<button class="md:hidden text-3xl text-blue-600 hover:text-gray-900 transition" on:click={toggleMobileMenu}>
        {mobileMenuOpen ? '✕' : '☰'}
      </button>
    </div>

    
{#if mobileMenuOpen}
      <div class="md:hidden pt-4 pb-5 px-6 space-y-3 bg-white border-t border-gray-200 absolute w-full shadow-lg">
        <a href="/homepage" class="block py-3 px-4 rounded-md text-xl font-medium hover:bg-gray-100 hover:text-blue-700 transition">Home</a>
        <a href="/shop" class="block py-3 px-4 rounded-md text-xl font-medium hover:bg-gray-100 hover:text-blue-700 transition">Shop</a>
        <a href="/cart" class="block py-3 px-4 rounded-md text-xl font-medium hover:bg-gray-100 hover:text-blue-700 transition">Cart</a>
        <a href="/profile" class="block py-3 px-4 rounded-md text-xl font-medium hover:bg-gray-100 hover:text-blue-700 transition">Profile</a>

        {#if data.user?.isAdmin}
          <a href="/dashboard" class="block py-3 px-4 rounded-md text-xl font-bold text-green-600 hover:bg-gray-100 transition">Dashboard</a>
        {/if}

        <form action="?/logout" method="POST" use:enhance>
          <button
            type="submit"
            class="mt-4 w-full rounded-md bg-red-600 px-4 py-3 text-white font-semibold text-xl hover:bg-red-700 transition"
          >
            Logout
          </button>
        </form>
      </div>
    {/if}
  </nav>

  <main>
    
<section class="relative px-6 py-40 sm:py-52 text-center text-gray-900 overflow-hidden border-b-4 border-blue-400">
      <div class="absolute inset-0 z-0">
        <img
          src="https://cdn.mos.cms.futurecdn.net/EE7JNKVDrEisAC4HsUzAb8.jpg"
          alt="High-end gaming setup"
          class="w-full h-full object-cover opacity-30" 
/>
        <div class="absolute inset-0 bg-gradient-to-r from-blue-100/80 via-indigo-200/50 to-blue-100/80"></div>
      </div>

      <div class="relative z-10 max-w-5xl mx-auto animate-fadeInUp">
        <h1 class="text-7xl sm:text-8xl font-extrabold mb-8 tracking-tight leading-tight text-gray-900">
          <span class="text-blue-700 drop-shadow-lg shadow-blue-300/50">GAMING LAPTOP</span> POWER. RE-ENGINEERED.
        </h1>
        <p class="text-2xl sm:text-3xl mb-12 text-gray-700 max-w-3xl mx-auto">
          Unleash the **raw power** of the latest generation. Find your **perfect gaming laptop**, dominate the leaderboard, and experience true immersion.
        </p>
        <div class="flex justify-center gap-8">
          <a href="/shop" class="rounded-lg bg-blue-600 text-white px-10 py-5 text-2xl font-bold uppercase hover:bg-blue-700 transition transform hover:scale-[1.03] shadow-xl shadow-blue-600/40 tracking-wider active:scale-100">
            Shop Gaming Laptops
          </a>
          <a href="/build-guide" class="rounded-lg border-2 border-gray-700 px-10 py-5 text-2xl font-bold uppercase hover:bg-gray-100 hover:text-gray-900 transition tracking-wider">
            Laptop Build Guide
          </a>
        </div>
      </div>
    </section>

    <hr class="border-gray-300 my-16 max-w-7xl mx-auto" />

    
<section class="px-6 py-16 max-w-7xl mx-auto">
      <h2 class="text-5xl font-extrabold mb-14 text-center text-blue-700 tracking-wide">
        🔥 Featured Elite Gaming Laptops
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {#each topLaptops as laptop (laptop.name)}
          <div class="bg-white rounded-2xl shadow-2xl hover:shadow-blue-300/50 transition duration-500 p-8 border-2 border-gray-200 hover:border-blue-400 group transform hover:-translate-y-2 relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-blue-100/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

            <div class="h-64 mb-8 overflow-hidden rounded-xl">
              <img src={laptop.image} alt={laptop.name} class="w-full h-full object-cover rounded-xl transition duration-500 group-hover:scale-[1.05] shadow-lg" />
            </div>

            <h3 class="text-3xl font-bold text-gray-900 mb-2">{laptop.name}</h3>
            <p class="text-lg text-gray-600 mb-4 italic">{laptop.description}</p>
            
            <div class="bg-gray-100 p-5 rounded-lg mb-6 border border-gray-200">
                <h4 class="text-xl font-bold text-blue-600 mb-3 border-b-2 border-gray-300 pb-2">Full Specifications ({laptop.model})</h4>
                <ul class="text-lg text-gray-700 space-y-2">
                    <li><span class="font-semibold text-gray-900">CPU:</span> {laptop.processor}</li>
                    <li><span class="font-semibold text-gray-900">GPU:</span> {laptop.gpu}</li>
                    <li><span class="font-semibold text-gray-900">RAM:</span> {laptop.ram}</li>
                    <li><span class="font-semibold text-gray-900">Storage:</span> {laptop.storage}</li>
                    <li><span class="font-semibold text-gray-900">Display:</span> {laptop.display}</li>
                </ul>
            </div>
            <div class="flex justify-between items-end mb-8">
                <p class="text-5xl text-blue-600 font-black">
                    {formatPrice(laptop.price)}
                </p>
                <span class="text-xl text-gray-500 line-through">
                    ${laptop.price.toLocaleString()}
                </span>
            </div>
            
            <form
              method="POST"
              action="?/addToCart"
              use:enhance={() => {
                return ({ result }) => {
                  if (result.type === 'success' && typeof result.data?.message === 'string') {
                    modalMessage = result.data.message;
                    showModal = true;
                  }
                };
              }}
            >
              <input type="hidden" name="product" value={laptop.name} />
              <button
                type="submit"
                class="w-full rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-4 font-extrabold uppercase tracking-widest text-xl transition-all duration-300 ease-in-out hover:from-green-600 hover:to-teal-600 shadow-lg shadow-green-500/30 active:scale-[0.99] border-2 border-transparent hover:border-white"
              >
                SECURE YOUR LAPTOP 🛒
              </button>
            </form>
          </div>
        {/each}
      </div>
      <div class="text-center mt-16">
          <a href="/shop" class="inline-flex items-center text-2xl font-bold text-blue-700 hover:text-blue-900 transition group">
              View All Gaming Laptops
              <svg class="ml-3 w-7 h-7 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </a>
      </div>
    </section>

    <hr class="border-gray-300 my-16 max-w-7xl mx-auto" />

    
<section class="px-6 py-16 max-w-7xl mx-auto">
        <h2 class="text-5xl font-extrabold mb-14 text-center text-red-600 tracking-wide">
            Why Choose GameTech for Your Gaming Laptop?
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div class="p-8 bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:shadow-red-300/50 transition duration-300 transform hover:scale-[1.02]">
                <div class="text-6xl mb-5 text-red-600">⚡</div>
                <h3 class="text-2xl font-bold mb-3">Unrivaled Performance</h3>
                <p class="text-lg text-gray-600">Only the latest CPUs and GPUs optimized for competitive gaming laptops.</p>
            </div>
            <div class="p-8 bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:shadow-red-300/50 transition duration-300 transform hover:scale-[1.02]">
                <div class="text-6xl mb-5 text-red-600">🛡️</div>
                <h3 class="text-2xl font-bold mb-3">Laptop Warranty</h3>
                <p class="text-lg text-gray-600">2-year premium hardware protection exclusively for your gaming laptop.</p>
            </div>
            <div class="p-8 bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:shadow-red-300/50 transition duration-300 transform hover:scale-[1.02]">
                <div class="text-6xl mb-5 text-red-600">🛠️</div>
                <h3 class="text-2xl font-bold mb-3">Expert Consultation</h3>
                <p class="text-lg text-gray-600">Free consultation with our experts to find the right gaming laptop specifications for you.</p>
            </div>
        </div>
    </section>

    
<section class="bg-blue-600/90 border-t-4 border-b-4 border-blue-400 py-20 mt-16">
        <div class="max-w-4xl mx-auto text-center px-6">
            <h2 class="text-4xl sm:text-5xl font-extrabold text-white mb-6">Ready to Upgrade Your Gaming Laptop?</h2>
            <p class="text-xl text-blue-100 mb-10">
                Don't settle for less. Find the **portable powerhouse** you need to dominate any game today.
            </p>
            <a href="/shop" class="rounded-full bg-red-600 text-white px-10 py-5 text-2xl font-bold uppercase hover:bg-red-700 transition shadow-lg shadow-red-600/40 transform hover:scale-105 active:scale-100">
                Shop Gaming Laptops Now!
            </a>
        </div>
    </section>
  </main>

  
{#if showModal}
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-6 transition-opacity duration-300">
      <div class="bg-white border-2 border-green-500 rounded-2xl p-10 max-w-md w-full text-center shadow-[0_0_40px_rgba(34,197,94,0.4)] animate-bounceIn text-lg">
        <h2 class="text-4xl font-extrabold text-green-600 mb-4 flex items-center justify-center">
            <span class="mr-4">✅</span> SUCCESS!
        </h2>
        <p class="text-xl text-gray-700 mb-8 font-semibold">{modalMessage}</p>
        <button
          on:click={() => (showModal = false)}
          class="mt-4 px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-xl hover:bg-blue-700 transition shadow-md shadow-blue-600/30 active:scale-98"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  {/if}

  
<footer class="bg-gray-100 px-6 py-16 text-lg border-t-4 border-blue-400">
    <div class="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        <div>
            <h4 class="text-2xl font-bold text-blue-700 mb-6">GameTech</h4>
            <ul class="space-y-3 text-gray-700">
                <li><a href="/about" class="hover:text-gray-900 transition">About Us</a></li>
                <li><a href="/careers" class="hover:text-gray-900 transition">Careers</a></li>
                <li><a href="/sustainability" class="hover:text-gray-900 transition">Sustainability</a></li>
            </ul>
        </div>
        <div>
            <h4 class="text-2xl font-bold text-blue-700 mb-6">Support</h4>
            <ul class="space-y-3 text-gray-700">
                <li><a href="/contact" class="hover:text-gray-900 transition">Contact Us</a></li>
                <li><a href="/faq" class="hover:text-gray-900 transition">FAQ</a></li>
                <li><a href="/shipping" class="hover:text-gray-900 transition">Shipping & Returns</a></li>
            </ul>
        </div>
        <div>
            <h4 class="text-2xl font-bold text-blue-700 mb-6">Products</h4>
            <ul class="space-y-3 text-gray-700">
                <li><a href="/laptops" class="hover:text-gray-900 transition">Gaming Laptops</a></li>
                <li><a href="/desktops" class="hover:text-gray-900 transition">Gaming Peripherals</a></li>
                <li><a href="/accessories" class="hover:text-gray-900 transition">Laptop Accessories</a></li>
            </ul>
        </div>
        <div class="col-span-2 md:col-span-1">
            <h4 class="text-2xl font-bold text-blue-700 mb-6">Newsletter</h4>
            <p class="text-xl text-gray-700 mb-5">Get the latest deals and gaming laptop news.</p>
            <form>
                <input type="email" placeholder="Your Email" class="w-full p-4 rounded-lg bg-white border-2 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg" />
                <button type="submit" class="mt-5 w-full bg-red-600 text-white p-4 rounded-lg font-semibold text-xl hover:bg-red-700 transition">Subscribe</button>
            </form>
        </div>
    </div>
    <div class="mt-16 pt-8 border-t-2 border-gray-200 text-center text-gray-600 text-xl">
        &copy; {new Date().getFullYear()} GameTech. All rights reserved. | "Victory isn't given, it's earned by the hardware you choose."
    </div>
  </footer>
</div>

<style>
    /* Custom Tailwind classes for the hero section animation and modal */
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fadeInUp {
        animation: fadeInUp 1s ease-out;
    }
    @keyframes bounceIn {
        0% { transform: scale(0.9); opacity: 0; }
        60% { transform: scale(1.05); opacity: 1; }
        100% { transform: scale(1); }
    }
    .animate-bounceIn {
        animation: bounceIn 0.3s ease-out forwards;
    }
</style>