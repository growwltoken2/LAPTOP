<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';

    // --- Core Logic (UNCHANGED) ---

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

    onMount(() => {
        const raw = localStorage.getItem('cart');
        cart = raw ? JSON.parse(raw) : [];
    });

    const formatPrice = (usd: number) =>
        `₱${Math.round(usd * usdToPhp).toLocaleString('en-US')}`;

    $: total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    function removeFromCart(name: string) {
        cart = cart.filter((item) => item.name !== name);
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function updateQuantity(name: string, qty: number) {
        if (qty < 1) return;
        cart = cart.map((item) =>
            item.name === name ? { ...item, quantity: qty } : item
        );
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function proceedToCheckout() {
        goto('/checkout');
    }
</script>

<header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-4 border-blue-600 text-gray-900 shadow-xl">
    <div class="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
        <a href="/" class="text-4xl lg:text-5xl font-extrabold tracking-widest text-blue-700 hover:text-blue-900 transition-all">
            <span class="text-green-500">GAME</span>STORE
        </a>

        <nav class="hidden md:flex gap-10 items-center text-xl font-semibold">
            <a href="/homepage" class="text-gray-700 hover:text-blue-700 transition after:block after:scale-x-0 after:h-[3px] after:bg-blue-600 after:transition after:origin-left hover:after:scale-x-100">Home</a>
            <a href="/shop" class="text-gray-700 hover:text-blue-700 transition after:block after:scale-x-0 after:h-[3px] after:bg-blue-600 after:transition after:origin-left hover:after:scale-x-100">Shop</a>
            <a href="/cart" class="text-blue-700 font-bold border-b-4 border-blue-600 pb-1">Cart</a>
            <a href="/orders" class="text-gray-700 hover:text-blue-700 transition after:block after:scale-x-0 after:h-[3px] after:bg-blue-600 after:transition after:origin-left hover:after:scale-x-100">Orders</a>
            <a href="/profile" class="text-gray-700 hover:text-blue-700 transition after:block after:scale-x-0 after:h-[3px] after:bg-blue-600 after:transition after:origin-left hover:after:scale-x-100">Profile</a>
        </nav>
        
        </div>
</header>

---

<main class="min-h-screen bg-gray-50 text-gray-900 px-6 sm:px-10 py-16 lg:py-20">
    <div class="max-w-7xl mx-auto">
        <h1 class="text-6xl lg:text-7xl font-extrabold text-center text-blue-700 mb-16 tracking-tight drop-shadow-md">
            Your Shopping Cart 🛒
        </h1>

        {#if cart.length === 0}
            <p class="text-center text-gray-600 text-3xl font-medium p-12 bg-white rounded-xl shadow-lg border border-gray-200">
                Your cart is currently **empty**. Time to find your next machine!
            </p>
        {:else}
            <div class="grid lg:grid-cols-3 gap-10">
                <div class="lg:col-span-2 space-y-8">
                    {#each cart as item (item.name)}
                        <div
                            class="group flex flex-col sm:flex-row bg-white border-2 border-gray-200 hover:border-blue-400 rounded-3xl p-6 sm:p-8 shadow-2xl transition-all duration-300"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                class="w-full sm:w-64 h-64 object-cover rounded-2xl border-2 border-gray-300 transition group-hover:shadow-lg"
                            />

                            <div class="flex flex-col flex-grow mt-6 sm:mt-0 sm:ml-8 justify-between">
                                <div>
                                    <h2 class="text-4xl font-extrabold text-gray-900 group-hover:text-blue-700 transition leading-tight">
                                        {item.name}
                                    </h2>
                                    <p class="text-xl text-blue-600 font-semibold mt-2">{item.brand}</p>
                                    <p class="text-lg text-gray-600 mt-3">{item.spec}</p>
                                </div>

                                <div class="flex items-center justify-between mt-8 pt-4 border-t border-gray-100">
                                    <div class="flex items-center gap-6">
                                        <p class="text-green-600 font-black text-3xl tracking-wide">{formatPrice(item.price)}</p>
                                        
                                        <input
                                            type="number"
                                            min="1"
                                            value={item.quantity}
                                            on:change={(e) => updateQuantity(item.name, +e.currentTarget.value)}
                                            class="w-24 text-center bg-gray-100 border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-gray-900 rounded-xl py-3 text-xl font-bold outline-none transition"
                                        />
                                    </div>
                                    
                                    <button
                                        class="text-red-600 hover:text-red-800 text-2xl font-bold flex items-center gap-2 transition active:scale-95"
                                        on:click={() => removeFromCart(item.name)}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                            stroke-width="3" stroke="currentColor" class="w-7 h-7">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    {/each}
                </div>

                <div class="bg-white rounded-3xl p-10 border-4 border-blue-100 shadow-2xl shadow-blue-200/50 h-fit sticky top-28">
                    <h2 class="text-4xl font-extrabold text-blue-700 mb-8">Order Summary</h2>
                    <div class="space-y-6 text-gray-700 text-2xl">
                        <div class="flex justify-between">
                            <p>Subtotal ({cart.length} {cart.length === 1 ? 'item' : 'items'})</p>
                            <p class="font-semibold">{formatPrice(total)}</p>
                        </div>
                        <div class="flex justify-between">
                            <p>Shipping Estimate</p>
                            <p class="text-green-600 font-bold">FREE</p>
                        </div>
                        <hr class="border-gray-200 my-6 border-2" />
                        <div class="flex justify-between text-3xl font-black text-gray-900">
                            <p>Grand Total</p>
                            <p class="text-green-600">{formatPrice(total)}</p>
                        </div>
                    </div>
                    
                    <button
                        on:click={proceedToCheckout}
                        class="w-full mt-12 bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-5 rounded-2xl text-3xl shadow-xl shadow-blue-500/40 transition-all duration-300 active:scale-[0.98]"
                    >
                        Proceed to Checkout →
                    </button>
                </div>
            </div>
        {/if}
    </div>
</main>

---

<footer class="bg-gray-800 text-gray-300 mt-20">
    <div class="px-6 lg:px-10 py-12 text-center text-xl font-medium max-w-7xl mx-auto">
        <p class="text-blue-400 font-bold mb-2">
            Thank you for using GameStore!
        </p>
        <p class="text-gray-400 text-lg">
            Built for class presentation.
        </p>
    </div>
</footer>