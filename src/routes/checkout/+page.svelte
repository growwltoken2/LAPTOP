<script lang="ts">
  import { onMount } from 'svelte';

  let fullName = '', address = '', city = '', postalCode = '', email = '', phoneNumber = '';
  let paymentMethod = 'GCash';
  let cart: { name: string; price: number; quantity: number }[] = [];

  let mobileMenuOpen = false;

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  onMount(() => {
    const raw = localStorage.getItem('cart');
    cart = raw ? JSON.parse(raw) : [];
  });

  const total = () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
</script>

<div class="min-h-screen bg-gray-950 text-white">
  <!-- ✅ Navigation Bar -->
  <nav class="bg-gray-950 border-b border-gray-700 px-6 py-4">
    <div class="max-w-7xl mx-auto flex justify-between items-center">
      <div class="text-xl font-bold text-blue-400">GameTech</div>

      <div class="hidden md:flex gap-6 items-center text-sm font-medium">
        <a href="/homepage" class="hover:text-blue-400">Home</a>
        <a href="/shop" class="hover:text-blue-400">Shop</a>
        <a href="/cart" class="hover:text-blue-400">Cart</a>
        <a href="/orders" class="hover:text-blue-400">Orders</a>
        <a href="/profile" class="hover:text-blue-400">Profile</a>

        <form method="GET" action="/logout">
          <button
            type="submit"
            class="rounded-md bg-red-600 px-3 py-1 text-white hover:bg-red-700 transition"
          >
            Logout
          </button>
        </form>
      </div>

      <button class="md:hidden text-gray-300" on:click={toggleMobileMenu}>
        {mobileMenuOpen ? '✖' : '☰'}
      </button>
    </div>

    {#if mobileMenuOpen}
      <div class="md:hidden mt-4 space-y-2 text-sm font-medium">
        <a href="/homepage" class="block hover:text-blue-400">Home</a>
        <a href="/shop" class="block hover:text-blue-400">Shop</a>
        <a href="/cart" class="block hover:text-blue-400">Cart</a>
        <a href="/orders" class="block hover:text-blue-400">Orders</a>
        <a href="/profile" class="block hover:text-blue-400">Profile</a>

        <form method="GET" action="/logout">
          <button
            type="submit"
            class="block w-full rounded-md bg-red-600 px-3 py-1 text-white hover:bg-red-700 transition"
          >
            Logout
          </button>
        </form>
      </div>
    {/if}
  </nav>

  <!-- ✅ Checkout Form -->
  <main class="px-6 py-12">
    <h1 class="text-3xl font-bold text-blue-400 mb-8 text-center">🧾 Checkout</h1>

    <form method="POST" action="?/placeOrder" class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      <!-- Customer Info -->
      <div class="space-y-6">
        <div>
          <label for="fullName" class="block mb-1 text-sm font-semibold text-gray-300">Full Name</label>
          <input id="fullName" name="fullName" bind:value={fullName} required placeholder="Enter full name"
            class="w-full bg-gray-800 p-3 rounded text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div>
          <label for="phoneNumber" class="block mb-1 text-sm font-semibold text-gray-300">Phone Number</label>
          <input id="phoneNumber" name="phoneNumber" bind:value={phoneNumber} required placeholder="Enter phone number"
            class="w-full bg-gray-800 p-3 rounded text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div>
          <label for="email" class="block mb-1 text-sm font-semibold text-gray-300">Email</label>
          <input id="email" name="email" bind:value={email} required placeholder="Enter email"
            class="w-full bg-gray-800 p-3 rounded text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div>
          <label for="postalCode" class="block mb-1 text-sm font-semibold text-gray-300">Postal Code</label>
          <input id="postalCode" name="postalCode" bind:value={postalCode} required placeholder="Enter postal code"
            class="w-full bg-gray-800 p-3 rounded text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div>
          <label for="address" class="block mb-1 text-sm font-semibold text-gray-300">Address</label>
          <input id="address" name="address" bind:value={address} required placeholder="Enter address"
            class="w-full bg-gray-800 p-3 rounded text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div>
          <label for="city" class="block mb-1 text-sm font-semibold text-gray-300">City</label>
          <input id="city" name="city" bind:value={city} required placeholder="Enter city"
            class="w-full bg-gray-800 p-3 rounded text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      <!-- Payment + Cart -->
      <div class="space-y-6">
        <div>
          <label for="paymentMethod" class="block mb-1 text-sm font-semibold text-gray-300">💳 Payment Method</label>
          <select id="paymentMethod" name="paymentMethod" bind:value={paymentMethod}
            class="w-full bg-gray-800 p-3 rounded text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="GCash">GCash</option>
            <option value="Card">Card</option>
            <option value="Cash on Delivery">Cash on Delivery</option>
          </select>
        </div>

        <div class="bg-gray-800 p-4 rounded-lg shadow border border-gray-700">
          <h2 class="text-lg font-bold text-blue-400 mb-2">🛒 Cart Summary</h2>
          {#if cart.length > 0}
            <ul class="space-y-2 text-sm">
              {#each cart as item}
                <li class="flex justify-between">
                  <span>{item.name} × {item.quantity}</span>
                  <span>₱{Math.round(item.price * item.quantity * 56).toLocaleString()}</span>
                </li>
              {/each}
            </ul>
            <p class="mt-4 text-right font-bold text-lg text-green-400">
              Total: ₱{Math.round(total() * 56).toLocaleString()}
            </p>
          {:else}
            <p class="text-gray-400">Your cart is empty.</p>
          {/if}
        </div>

        <input type="hidden" name="customerInfo"
          value={JSON.stringify({ fullName, address, city, postalCode, email, phoneNumber })} />
        <input type="hidden" name="cart" value={JSON.stringify(cart)} />

        <button type="submit"
          class="w-full bg-green-600 hover:bg-green-500 transition px-6 py-3 mt-4 rounded text-white font-bold text-lg">
          ✅ Place Order
        </button>
      </div>
    </form>
  </main>
</div>