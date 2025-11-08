<script lang="ts">
    // Preserve the data structure and formatting logic
    export let data: {
        user: { id: string; username: string };
        stats: {
            totalOrders: number;
            pendingOrders: number;
            deliveredOrders: number;
            totalSpent: number;
        };
    };

    const formatPrice = (usd: number) =>
        `₱${Math.round((usd ?? 0) * 56).toLocaleString('en-US')}`;

    // Array for statistics cards, making rendering cleaner
    const statCards = [
        {
            title: "Total Orders",
            value: data.stats.totalOrders,
            icon: '📦',
            color: 'bg-blue-50 border-blue-200 text-blue-700'
        },
        {
            title: "Orders Pending",
            value: data.stats.pendingOrders,
            icon: '🕒',
            color: 'bg-yellow-50 border-yellow-200 text-yellow-700'
        },
        {
            title: "Orders Delivered",
            value: data.stats.deliveredOrders,
            icon: '✅',
            color: 'bg-green-50 border-green-200 text-green-700'
        },
        {
            title: "Total Spent",
            value: formatPrice(data.stats.totalSpent),
            icon: '💸',
            color: 'bg-indigo-50 border-indigo-200 text-indigo-700',
            isMoney: true
        }
    ];

    // Placeholder data for achievements/badges
    const userBadges = [
        { name: "First Purchase", acquired: true, description: "Completed your first order." },
        { name: "Spending Spree", acquired: data.stats.totalSpent > 500, description: "Spent over ₱28,000 (approx $500)." },
        { name: "Three Orders", acquired: data.stats.totalOrders >= 3, description: "Successfully placed 3 or more orders." },
        { name: "Loyal Customer", acquired: false, description: "Reached 1 year active membership." },
    ];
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
            <a href="/orders" class="text-gray-700 hover:text-blue-700 transition">Orders</a>
            <a href="/profile" class="text-blue-700 font-bold border-b-4 border-blue-600 pb-1">Profile</a>
        </nav>
    </div>
</header>

<main class="min-h-screen bg-gray-50 text-gray-900 px-4 sm:px-6 py-16">
    <div class="max-w-6xl mx-auto">
        
        <div class="text-center mb-12 p-8 bg-white rounded-xl shadow-2xl border border-blue-400/50">
            <div class="text-7xl mb-4">👾</div>
            <h1 class="text-5xl font-extrabold text-gray-900 mb-2 tracking-tight">
                Player: <span class="text-blue-700">{data.user.username}</span>
            </h1>
            <p class="text-lg text-gray-600">User ID: {data.user.id} | Level: Pro Shopper</p>
        </div>

        <h2 class="text-3xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-3">
            Account Activity Summary
        </h2>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {#each statCards as card}
                <div class={`p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] flex flex-col justify-between h-36 border-2 ${card.color}`}>
                    <div class="flex items-center justify-between">
                        <p class="text-lg font-semibold opacity-90">{card.title}</p>
                        <span class="text-3xl">{card.icon}</span>
                    </div>
                    
                    {#if card.isMoney}
                        <p class="text-4xl font-extrabold text-green-700 mt-2">
                            {card.value}
                        </p>
                    {:else}
                        <p class="text-4xl font-extrabold mt-2">
                            {card.value}
                        </p>
                    {/if}
                </div>
            {/each}
        </div>
        
        <div class="grid lg:grid-cols-2 gap-10">
            <div class="p-8 bg-white rounded-xl shadow-xl border border-gray-200">
                <h3 class="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <span class="text-yellow-500">⭐</span> Your Achievements
                </h3>
                
                <div class="space-y-4">
                    {#each userBadges as badge}
                        <div class={`flex items-center p-3 rounded-lg border-l-4 ${badge.acquired ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-gray-50'}`}>
                            <span class="text-2xl mr-4">{badge.acquired ? '🏆' : '🔒'}</span>
                            <div class="flex-grow">
                                <p class="text-lg font-semibold text-gray-900">{badge.name}</p>
                                <p class="text-sm text-gray-600">{badge.description}</p>
                            </div>
                            <span class={`text-sm font-bold ${badge.acquired ? 'text-green-600' : 'text-gray-500'}`}>
                                {badge.acquired ? 'Earned' : 'Locked'}
                            </span>
                        </div>
                    {/each}
                </div>
            </div>

            <div class="p-8 bg-white rounded-xl shadow-xl border border-gray-200">
                <h3 class="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <span class="text-blue-500">🔗</span> Quick Links
                </h3>
                
                <div class="grid grid-cols-2 gap-4">
                    <a href="/orders" class="flex flex-col items-center justify-center p-6 bg-blue-50 border-2 border-blue-200 rounded-lg hover:bg-blue-100 transition-all shadow-md">
                        <span class="text-4xl">📦</span>
                        <span class="mt-2 text-lg font-semibold text-blue-700">View Orders</span>
                    </a>
                    <a href="/shop" class="flex flex-col items-center justify-center p-6 bg-green-50 border-2 border-green-200 rounded-lg hover:bg-green-100 transition-all shadow-md">
                        <span class="text-4xl">🛒</span>
                        <span class="mt-2 text-lg font-semibold text-green-700">Continue Shopping</span>
                    </a>
                    <a href="/support" class="flex flex-col items-center justify-center p-6 bg-yellow-50 border-2 border-yellow-200 rounded-lg hover:bg-yellow-100 transition-all shadow-md">
                        <span class="text-4xl">❓</span>
                        <span class="mt-2 text-lg font-semibold text-yellow-700">Help & Support</span>
                    </a>
                    <a href="/logout" class="flex flex-col items-center justify-center p-6 bg-gray-100 border-2 border-gray-300 rounded-lg hover:bg-gray-200 transition-all shadow-md">
                        <span class="text-4xl">➡️</span>
                        <span class="mt-2 text-lg font-semibold text-gray-700">Logout</span>
                    </a>
                </div>
            </div>
        </div>

    </div>
</main>