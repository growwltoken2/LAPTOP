<script lang="ts">
    import { enhance } from '$app/forms';

    // --- CORE LOGIC (UNCHANGED) ---
    export let data: {
        user: { id: string; username: string };
        orders: {
            id: string;
            items: { name: string; price: number; quantity: number }[];
            total: number;
            paymentMethod: string;
            customerInfo: {
                fullName: string;
                address: string;
                city: string;
                postalCode: string;
                email: string;
                phoneNumber: string;
            };
            status: string;
            date: string;
            expectedDelivery?: string;
            deliveredAt?: string;
        }[];
    };

    const formatPrice = (usd: number) =>
        `₱${Math.round(usd * 56).toLocaleString('en-US')}`;
    const steps = ["Pending", "Confirmed", "Shipped", "Delivered"];

    // Track which receipt modal is open
    let activeReceipt: string | null = null;
    function openReceipt(orderId: string) {
        activeReceipt = orderId;
    }
    function closeReceipt() {
        activeReceipt = null;
    }

    // Helper to get status colors for the light theme
    function getStatusBadge(status: string) {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700 border-green-300';
            case 'Shipped': return 'bg-blue-100 text-blue-700 border-blue-300';
            case 'Confirmed': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
            case 'Pending': return 'bg-gray-100 text-gray-700 border-gray-300';
            default: return 'bg-gray-200 text-gray-600 border-gray-400';
        }
    }
</script>

<header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-4 border-blue-600 text-gray-900 shadow-xl">
    <div class="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
        <a href="/" class="text-4xl lg:text-5xl font-extrabold tracking-widest text-blue-700 hover:text-blue-900 transition-all">
            <span class="text-green-500">GAME</span>STORE
        </a>

        <nav class="hidden md:flex gap-10 items-center text-xl font-semibold">
            <a href="/homepage" class="text-gray-700 hover:text-blue-700 transition">Home</a>
            <a href="/shop" class="text-gray-700 hover:text-blue-700 transition">Shop</a>
            <a href="/cart" class="text-gray-700 hover:text-blue-700 transition">Cart</a>
            <a href="/orders" class="text-blue-700 font-bold border-b-4 border-blue-600 pb-1">Orders</a>
            <a href="/profile" class="text-gray-700 hover:text-blue-700 transition">Profile</a>
        </nav>
    </div>
</header>

<main class="min-h-screen bg-gray-50 text-gray-900 px-4 sm:px-6 py-16">
    <div class="max-w-6xl mx-auto">
        <h1 class="text-5xl font-extrabold text-blue-700 mb-12 text-center tracking-tight">
            Your Order History 📝
        </h1>

        {#if data.orders.length === 0}
            <p class="text-center text-gray-600 text-2xl p-12 bg-white rounded-xl shadow-lg border border-gray-200">
                You haven’t placed any orders yet.
            </p>
        {:else}
            <div class="space-y-10">
                {#each data.orders as order}
                    <div class="bg-white rounded-2xl p-6 lg:p-8 shadow-xl border-2 border-gray-100 hover:border-blue-400/50 transition-all duration-300">
                        
                        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-200 pb-4 mb-6">
                            <div class="mb-4 sm:mb-0">
                                <h2 class="text-2xl font-extrabold text-gray-900 mb-1">
                                    Order ID: <span class="text-blue-600 font-semibold text-lg">{order.id}</span>
                                </h2>
                                <p class="text-sm text-gray-500">
                                    Placed: {order.date} | Payment: {order.paymentMethod}
                                </p>
                            </div>
                            
                            <span class={`px-4 py-2 rounded-full text-lg font-bold uppercase tracking-wider border ${getStatusBadge(order.status)} shadow-sm`}>
                                {order.status}
                            </span>
                        </div>

                        <div class="mt-4 mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h3 class="text-xl font-bold text-gray-700 mb-5">Tracking Progress</h3>
                            
                            <div class="flex justify-between items-center relative">
                                <div class="absolute inset-x-0 top-3 h-1 bg-gray-300 mx-10"></div>
                                
                                {#each steps as step, i}
                                    {@const isCompleted = steps.indexOf(order.status) >= i}
                                    
                                    <div class="flex-1 flex flex-col items-center z-10">
                                        <div class={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shadow-md transition-all
                                            ${isCompleted ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
                                            {#if isCompleted && step === 'Delivered'}
                                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            {:else if isCompleted}
                                                <div class="w-3 h-3 bg-white rounded-full"></div>
                                            {:else}
                                                {i+1}
                                            {/if}
                                        </div>
                                        <span class={`mt-2 text-xs font-medium text-center ${isCompleted ? 'text-blue-600' : 'text-gray-500'}`}>{step}</span>
                                    </div>
                                    
                                    {#if i < steps.length - 1}
                                        <div class={`flex-1 h-1 absolute top-3 transition-all duration-700 
                                            ${steps.indexOf(order.status) > i ? 'bg-blue-600' : 'bg-gray-300'}`} 
                                            style="left: calc((100% / {steps.length - 1}) * {i} + 40px); width: calc(100% / {steps.length - 1} - 80px);">
                                        </div>
                                    {/if}
                                {/each}
                            </div>
                            
                            {#if order.status === 'Shipped' && order.expectedDelivery}
                                <p class="text-center text-sm text-blue-600 mt-6 font-semibold">
                                    Expected Delivery: {order.expectedDelivery}
                                </p>
                            {:else if order.deliveredAt}
                                <p class="text-center text-sm text-green-600 mt-6 font-semibold">
                                    Delivered successfully on: {order.deliveredAt}
                                </p>
                            {/if}
                        </div>

                        <div class="pt-4 mt-4 border-t border-gray-200 flex justify-between items-center">
                            <p class="text-xl font-semibold text-gray-700">
                                Total Items: {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                            </p>
                            <p class="text-3xl font-extrabold text-green-600">
                                Total: {formatPrice(order.total)}
                            </p>
                        </div>

                        <div class="mt-6 pt-4 border-t border-gray-200 flex gap-4 flex-wrap justify-end">
                            
                            {#if order.status === 'Pending'}
                                <form method="POST" action="?/updateStatus" use:enhance>
                                    <input type="hidden" name="orderId" value={order.id} />
                                    <input type="hidden" name="newStatus" value="Confirmed" />
                                    <button type="submit" class="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-lg text-white font-semibold transition shadow-md">
                                        Confirm Order
                                    </button>
                                </form>

                                <form method="POST" action="?/cancel" use:enhance>
                                    <input type="hidden" name="orderId" value={order.id} />
                                    <button type="submit" class="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg text-white font-semibold transition shadow-md">
                                        Cancel Order
                                    </button>
                                </form>
                            {:else if order.status === 'Confirmed'}
                                <form method="POST" action="?/updateStatus" use:enhance>
                                    <input type="hidden" name="orderId" value={order.id} />
                                    <input type="hidden" name="newStatus" value="Shipped" />
                                    <button type="submit" class="bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-lg text-gray-900 font-semibold transition shadow-md">
                                        Mark as Shipped
                                    </button>
                                </form>
                            {/if}

                            <button on:click={() => openReceipt(order.id)} class="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-lg text-gray-700 font-semibold transition shadow-sm">
                                🧾 View Receipt
                            </button>

                            {#if order.status === 'Delivered'}
                                <form method="POST" action="?/deleteOrder" use:enhance>
                                    <input type="hidden" name="orderId" value={order.id} />
                                    <button type="submit" class="bg-white border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-5 py-2 rounded-lg font-semibold transition shadow-md">
                                        Delete
                                    </button>
                                </form>
                            {/if}
                        </div>

                        {#if activeReceipt === order.id}
                            <div class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
                                <div class="bg-white p-8 rounded-xl max-w-lg w-full shadow-2xl border-2 border-blue-600/50 text-gray-900">
                                    <h2 class="text-3xl font-extrabold mb-5 text-blue-700 border-b border-gray-300 pb-2">Order Receipt</h2>
                                    
                                    <div class="space-y-1 text-gray-700">
                                        <p><strong>Customer:</strong> <span class="font-semibold">{order.customerInfo.fullName}</span></p>
                                        <p><strong>Address:</strong> {order.customerInfo.address}, {order.customerInfo.city}</p>
                                        <p><strong>Contact:</strong> {order.customerInfo.email} | {order.customerInfo.phoneNumber}</p>
                                        <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
                                    </div>

                                    <ul class="mt-6 space-y-2 border-t border-b border-gray-300 py-4">
                                        {#each order.items as item}
                                            <li class="flex justify-between text-base text-gray-600">
                                                <span>{item.name} × **{item.quantity}**</span>
                                                <span class="text-gray-900 font-semibold">{formatPrice(item.price * item.quantity)}</span>
                                            </li>
                                        {/each}
                                    </ul>

                                    <p class="mt-4 text-right text-3xl font-extrabold text-green-600">
                                        Total: {formatPrice(order.total)}
                                    </p>

                                    <div class="mt-8 text-center">
                                        <button on:click={closeReceipt} class="bg-blue-600 px-6 py-3 rounded-xl text-white font-bold hover:bg-blue-700 transition shadow-lg">
                                            Close Receipt
                                        </button>
                                    </div>
                                </div>
                            </div>
                        {/if}
                    </div>
                {/each}
            </div>
        {/if}
    </div>
</main>