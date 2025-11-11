<script lang="ts">
  import { enhance } from '$app/forms';
  import { fly, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  export let data: {
    user: { id: string; username: string; isAdmin?: boolean };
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

  const steps = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

  const stepIndex = (status: string) => steps.indexOf(status);
  const isStepCompleted = (status: string, i: number) => stepIndex(status) >= i;
  const isStepBetween = (status: string, i: number) => stepIndex(status) > i;

  function getStatusBadge(status: string) {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-500/12 text-emerald-300 border-emerald-400/60';
      case 'Shipped':
        return 'bg-blue-500/15 text-blue-300 border-blue-400/70';
      case 'Confirmed':
        return 'bg-amber-500/15 text-amber-200 border-amber-400/65';
      case 'Pending':
        return 'bg-slate-500/18 text-slate-200 border-slate-400/60';
      default:
        return 'bg-slate-500/20 text-slate-200 border-slate-400/70';
    }
  }

  // dashboard stats
  $: totalOrders = data.orders.length;
  $: deliveredOrders = data.orders.filter((o) => o.status === 'Delivered').length;
  $: activeOrders = data.orders.filter((o) => o.status !== 'Delivered').length;
  $: totalSpent = data.orders.reduce((sum, o) => sum + o.total, 0);

  // which order's receipt modal is open
  let activeReceipt: string | null = null;

  function openReceipt(orderId: string) {
    activeReceipt = orderId;
  }

  function closeReceipt() {
    activeReceipt = null;
  }

  // Print receipt in new tab
  function printOrder(order: (typeof data.orders)[number]) {
    if (typeof window === 'undefined') return;

    const win = window.open('', '_blank', 'width=700,height=900');
    if (!win) return;

    const itemsRows = order.items
      .map(
        (item) => `
        <tr>
          <td style="padding:8px 4px;border-bottom:1px solid #e5e7eb;">${item.name}</td>
          <td style="padding:8px 4px;text-align:center;border-bottom:1px solid #e5e7eb;">${item.quantity}</td>
          <td style="padding:8px 4px;text-align:right;border-bottom:1px solid #e5e7eb;">${formatPrice(
            item.price * item.quantity
          )}</td>
        </tr>`
      )
      .join('');

    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Order Receipt - ${order.id}</title>
          <style>
            body {
              font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
              background: #020617;
              color: #e5e7eb;
              padding: 24px;
            }
            .card {
              max-width: 640px;
              margin: 0 auto;
              background: #020617;
              border-radius: 18px;
              border: 1px solid rgba(148,163,184,0.5);
              padding: 24px 28px;
              box-shadow: 0 24px 60px rgba(15,23,42,0.85);
            }
            h1 {
              font-size: 20px;
              margin-bottom: 4px;
            }
            .muted {
              color: #9ca3af;
              font-size: 12px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 12px;
              font-size: 13px;
            }
            .total {
              text-align: right;
              margin-top: 16px;
              font-size: 18px;
              font-weight: 700;
              color: #4ade80;
            }
            .badge {
              display: inline-flex;
              padding: 4px 10px;
              border-radius: 999px;
              font-size: 11px;
              letter-spacing: .08em;
              text-transform: uppercase;
              border: 1px solid rgba(96,165,250,0.6);
              color: #bfdbfe;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
              <div>
                <h1>GameTech Order Receipt</h1>
                <div class="muted">Order ID: ${order.id}</div>
                <div class="muted">Placed: ${order.date}</div>
              </div>
              <div class="badge">${order.status}</div>
            </div>

            <div style="margin-top:12px;font-size:13px;line-height:1.5;">
              <div><strong>Customer:</strong> ${order.customerInfo.fullName}</div>
              <div><strong>Address:</strong> ${order.customerInfo.address}, ${order.customerInfo.city}, ${order.customerInfo.postalCode}</div>
              <div><strong>Contact:</strong> ${order.customerInfo.email} | ${order.customerInfo.phoneNumber}</div>
              <div><strong>Payment:</strong> ${order.paymentMethod}</div>
            </div>

            <table>
              <thead>
                <tr>
                  <th style="text-align:left;padding:6px 4px;border-bottom:1px solid #4b5563;">Item</th>
                  <th style="text-align:center;padding:6px 4px;border-bottom:1px solid #4b5563;">Qty</th>
                  <th style="text-align:right;padding:6px 4px;border-bottom:1px solid #4b5563;">Amount</th>
                </tr>
              </thead>
              <tbody>
                ${itemsRows}
              </tbody>
            </table>

            <div class="total">Total: ${formatPrice(order.total)}</div>
          </div>
        </body>
      </html>
    `);

    win.document.close();
    win.focus();
    win.print();
  }

  let mobileMenuOpen = false;
  const toggleMobileMenu = () => (mobileMenuOpen = !mobileMenuOpen);
</script>

<div class="relative min-h-screen overflow-hidden bg-slate-900 text-slate-100">
  <!-- animated background glow -->
  <div
    class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.28),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(16,185,129,0.22),_transparent_45%)] bg-glow"
  ></div>

  <div class="relative z-10 flex min-h-screen flex-col">
    <!-- NAVBAR -->
    <nav
      class="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 px-6 py-3.5 text-slate-100 backdrop-blur supports-[backdrop-filter]:bg-slate-950/80"
      in:fly={{ y: -18, duration: 420, easing: cubicOut }}
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a
          href="/"
          class="text-2xl font-extrabold tracking-[0.18em] text-blue-400 uppercase transition hover:text-blue-300"
        >
          <span class="text-emerald-400">Game</span>Tech
        </a>

        <!-- desktop nav -->
        <div class="hidden items-center gap-6 text-sm font-medium md:flex">
          <a href="/homepage" class="hover:text-blue-300 transition-colors">
            Home
          </a>
          <a href="/shop" class="hover:text-blue-300 transition-colors">
            Shop
          </a>
          <a href="/cart" class="hover:text-blue-300 transition-colors">
            Cart
          </a>
          <a
            href="/orders"
            class="text-blue-300 underline underline-offset-4"
          >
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
              class="rounded-full bg-red-500 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white shadow-md shadow-red-500/40 transition hover:bg-red-400"
            >
              Logout
            </button>
          </form>
        </div>

        <!-- mobile toggle -->
        <button
          class="rounded-full border border-white/10 p-2 text-lg text-slate-200 transition hover:bg-white/5 md:hidden"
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
          class="space-y-2 border-t border-white/10 bg-slate-950/95 px-6 pb-5 pt-4 text-sm font-medium text-slate-100 md:hidden"
          transition:fade={{ duration: 180 }}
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
            class="block rounded-lg bg-blue-500/25 px-3 py-2 text-blue-100"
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
              class="block rounded-lg px-3 py-2 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/10 transition-colors"
            >
              Dashboard
            </a>
          {/if}

          <form method="POST" action="?/logout">
            <button
              type="submit"
              class="mt-3 w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-400"
            >
              Logout
            </button>
          </form>
        </div>
      {/if}
    </nav>

    <!-- MAIN -->
    <main class="flex-1 px-4 py-10 sm:px-6 md:py-14">
      <!-- header -->
      <div
        class="mx-auto max-w-6xl text-center md:text-left"
        in:fly={{ y: 24, duration: 500, delay: 80, easing: cubicOut }}
      >
        <p class="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-200 badge-glow">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
          Order history
        </p>
        <h1 class="mt-4 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl title-glow">
          Your GameTech orders
        </h1>
        <p class="mt-3 text-sm text-slate-200 sm:text-base max-w-2xl">
          See every gaming laptop you’ve ordered, track delivery progress, and download receipts anytime.
        </p>
      </div>

      <!-- dashboard stats -->
      {#if data.orders.length > 0}
        <section
          class="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4"
          in:fly={{ y: 30, duration: 520, delay: 170, easing: cubicOut }}
        >
          <div class="stat-card card-appear rounded-2xl border border-slate-700 bg-slate-900/85 p-4 shadow-sm shadow-blue-500/25">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Total spent
            </p>
            <p class="mt-2 text-2xl font-bold text-emerald-300">
              {formatPrice(totalSpent)}
            </p>
          </div>
          <div class="stat-card card-appear rounded-2xl border border-slate-700 bg-slate-900/85 p-4 shadow-sm shadow-blue-500/25">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Total orders
            </p>
            <p class="mt-2 text-2xl font-bold text-slate-50">
              {totalOrders}
            </p>
          </div>
          <div class="stat-card card-appear rounded-2xl border border-slate-700 bg-slate-900/85 p-4 shadow-sm shadow-blue-500/25">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Active orders
            </p>
            <p class="mt-2 text-2xl font-bold text-blue-300">
              {activeOrders}
            </p>
          </div>
          <div class="stat-card card-appear rounded-2xl border border-slate-700 bg-slate-900/85 p-4 shadow-sm shadow-blue-500/25">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Delivered
            </p>
            <p class="mt-2 text-2xl font-bold text-emerald-300">
              {deliveredOrders}
            </p>
          </div>
        </section>
      {/if}

      <!-- EMPTY STATE -->
      {#if data.orders.length === 0}
        <div
          class="mx-auto mt-16 max-w-xl rounded-3xl border border-slate-600/70 bg-slate-800/80 p-10 text-center shadow-[0_35px_70px_-30px_rgba(15,118,110,0.65)]"
          in:fade={{ duration: 320, delay: 160 }}
        >
          <h2 class="text-2xl font-semibold text-slate-50 sm:text-3xl">
            No orders yet
          </h2>
          <p class="mt-3 text-sm text-slate-200 sm:text-base">
            Once you place an order, it will appear here with full tracking and receipt details.
          </p>
          <a
            href="/shop"
            class="mt-8 inline-flex items-center justify-center rounded-full bg-emerald-400/90 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Browse gaming laptops
          </a>
        </div>
      {/if}

      <!-- ORDER LIST -->
      {#if data.orders.length > 0}
        <div class="mx-auto mt-10 max-w-6xl space-y-8">
          {#each data.orders as order, index}
            <section
              class="order-card card-appear relative overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-slate-950/95 p-6 shadow-[0_35px_70px_-35px_rgba(59,130,246,0.55)] backdrop-blur-sm transition duration-300"
              in:fly={{ y: 36, duration: 520, delay: 240 + index * 110, easing: cubicOut }}
            >
              <div class="pointer-events-none absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-blue-500/10 via-transparent to-transparent"></div>

              <!-- TOP ROW -->
              <div class="relative flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p class="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-300 ring-1 ring-slate-600/70">
                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                    Order ID
                  </p>
                  <h2 class="mt-2 text-xl font-semibold text-slate-50 sm:text-2xl">
                    <span class="inline-flex items-center rounded-full bg-slate-900/80 px-3 py-1 text-blue-300 ring-1 ring-blue-500/50 shadow-sm">
                      #{order.id}
                    </span>
                  </h2>
                  <p class="mt-2 text-xs text-slate-300 sm:text-sm">
                    Placed:
                    <span class="text-slate-100">{order.date}</span>
                    · Payment:
                    <span class="text-slate-100">{order.paymentMethod}</span>
                  </p>
                </div>

                <span
                  class={`inline-flex items-center justify-center rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${getStatusBadge(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </div>

              <!-- PROGRESS -->
              <div class="mt-6 rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <h3 class="text-sm font-semibold text-slate-100">
                  Tracking progress
                </h3>

                <div class="mt-4 flex flex-wrap items-center gap-4 timeline">
                  {#each steps as step, i}
                    <div class="flex items-center gap-2">
                      <div
                        class={`step-dot flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                          isStepCompleted(order.status, i)
                            ? 'step-dot-completed bg-blue-500 text-white'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {#if isStepCompleted(order.status, i) && step === 'Delivered'}
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            stroke-width="3"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        {:else if isStepCompleted(order.status, i)}
                          <div class="h-2 w-2 rounded-full bg-white"></div>
                        {:else}
                          {i + 1}
                        {/if}
                      </div>
                      <span
                        class={`text-[11px] font-medium ${
                          isStepCompleted(order.status, i)
                            ? 'text-blue-300'
                            : 'text-slate-400'
                        }`}
                      >
                        {step}
                      </span>
                      {#if i < steps.length - 1}
                        <div
                          class={`timeline-connector h-[3px] w-10 rounded-full ${
                            isStepBetween(order.status, i)
                              ? 'timeline-connector-active'
                              : 'bg-slate-800'
                          }`}
                        ></div>
                      {/if}
                    </div>
                  {/each}
                </div>

                {#if order.status === 'Shipped' && order.expectedDelivery}
                  <p class="mt-4 text-center text-xs font-semibold text-blue-300">
                    Expected delivery: {order.expectedDelivery}
                  </p>
                {/if}

                {#if order.deliveredAt && order.status === 'Delivered'}
                  <p class="mt-4 text-center text-xs font-semibold text-emerald-300">
                    Delivered successfully on: {order.deliveredAt}
                  </p>
                {/if}
              </div>

              <!-- TOTALS -->
              <div class="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p class="text-sm text-slate-300">
                  Total items:
                  <span class="font-semibold text-slate-50">
                    {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </p>
                <p class="text-2xl font-extrabold text-emerald-300 sm:text-3xl">
                  {formatPrice(order.total)}
                </p>
              </div>

              <!-- ACTIONS -->
              <div class="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
                {#if order.status === 'Pending'}
                  <form method="POST" action="?/updateStatus" use:enhance>
                    <input type="hidden" name="orderId" value={order.id} />
                    <input type="hidden" name="newStatus" value="Confirmed" />
                    <button
                      type="submit"
                      class="btn-primary rounded-xl bg-blue-500 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white shadow"
                    >
                      Confirm order
                    </button>
                  </form>

                  <form method="POST" action="?/cancel" use:enhance>
                    <input type="hidden" name="orderId" value={order.id} />
                    <button
                      type="submit"
                      class="btn-danger rounded-xl bg-red-600 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white shadow"
                    >
                      Cancel order
                    </button>
                  </form>
                {/if}

                {#if order.status === 'Confirmed'}
                  <form method="POST" action="?/updateStatus" use:enhance>
                    <input type="hidden" name="orderId" value={order.id} />
                    <input type="hidden" name="newStatus" value="Shipped" />
                    <button
                      type="submit"
                      class="btn-primary rounded-xl bg-amber-400 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-900 shadow"
                    >
                      Mark as shipped
                    </button>
                  </form>
                {/if}

                <!-- View + Print -->
                <button
                  type="button"
                  on:click={() => openReceipt(order.id)}
                  class="btn-ghost rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-100"
                >
                  🧾 View receipt
                </button>

                <button
                  type="button"
                  on:click={() => printOrder(order)}
                  class="btn-outline rounded-xl border border-emerald-400/60 bg-emerald-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200"
                >
                  🖨 Print receipt
                </button>

                {#if order.status === 'Delivered'}
                  <form method="POST" action="?/deleteOrder" use:enhance>
                    <input type="hidden" name="orderId" value={order.id} />
                    <button
                      type="submit"
                      class="btn-outline-danger rounded-xl border border-red-400/70 bg-red-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-red-200"
                    >
                      Delete
                    </button>
                  </form>
                {/if}
              </div>

              <!-- RECEIPT MODAL -->
              {#if activeReceipt === order.id}
                <div
                  class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur"
                  transition:fade={{ duration: 180 }}
                >
                  <div
                    class="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-600/70 bg-slate-950/95 p-7 text-slate-100 shadow-[0_40px_90px_-35px_rgba(15,23,42,0.95)]"
                    in:fly={{ y: 26, duration: 220, easing: cubicOut }}
                    role="dialog"
                    aria-modal="true"
                  >
                    <!-- header -->
                    <div class="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <h2 class="text-xl font-bold text-slate-50 sm:text-2xl">
                          Order receipt
                        </h2>
                        <p class="mt-1 text-xs text-slate-400">
                          #{order.id} · {order.date}
                        </p>
                      </div>
                      <button
                        type="button"
                        class="rounded-full border border-white/15 p-1.5 text-slate-300 hover:bg-white/5"
                        on:click={closeReceipt}
                        aria-label="Close receipt"
                      >
                        ✕
                      </button>
                    </div>

                    <!-- body -->
                    <div class="mt-4 grid gap-6 sm:grid-cols-2">
                      <div class="space-y-2 text-xs sm:text-sm">
                        <h3 class="mb-2 text-sm font-semibold text-slate-100">
                          Customer details
                        </h3>

                        <div>
                          <p class="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                            Full name
                          </p>
                          <p class="text-sm font-semibold text-slate-100">
                            {order.customerInfo.fullName}
                          </p>
                        </div>

                        <div>
                          <p class="mt-2 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                            Address
                          </p>
                          <p class="text-sm text-slate-100">
                            {order.customerInfo.address}, {order.customerInfo.city}{' '}
                            {order.customerInfo.postalCode}
                          </p>
                        </div>

                        <div>
                          <p class="mt-2 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                            Contact
                          </p>
                          <p class="text-sm text-slate-100">
                            {order.customerInfo.email} · {order.customerInfo.phoneNumber}
                          </p>
                        </div>

                        <div>
                          <p class="mt-2 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                            Payment method
                          </p>
                          <p class="text-sm text-slate-100">
                            {order.paymentMethod}
                          </p>
                        </div>
                      </div>

                      <div class="space-y-2 text-sm">
                        <h3 class="mb-2 text-sm font-semibold text-slate-100">
                          Items
                        </h3>
                        <ul class="space-y-1">
                          {#each order.items as item}
                            <li class="flex items-center justify-between gap-4">
                              <div>
                                <p class="font-medium text-slate-100">
                                  {item.name}
                                </p>
                                <p class="text-xs text-slate-400">
                                  Qty: {item.quantity}
                                </p>
                              </div>
                              <span class="text-sm font-semibold text-emerald-300">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </li>
                          {/each}
                        </ul>

                        <div class="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                          <span class="text-xs text-slate-300">Total</span>
                          <span class="text-xl font-extrabold text-emerald-300">
                            {formatPrice(order.total)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <!-- footer buttons -->
                    <div class="mt-6 flex flex-wrap justify-end gap-3">
                      <button
                        type="button"
                        on:click={() => printOrder(order)}
                        class="btn-outline rounded-full border border-emerald-400/60 bg-emerald-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200"
                      >
                        🖨 Print
                      </button>
                      <button
                        type="button"
                        on:click={closeReceipt}
                        class="btn-primary rounded-full bg-blue-500 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              {/if}
            </section>
          {/each}
        </div>
      {/if}
    </main>
  </div>
</div>

<style>
  /* background slow movement */
  @keyframes glowMove {
    0% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    50% {
      transform: translateY(-8px) scale(1.02);
      opacity: 0.9;
    }
    100% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
  }

  .bg-glow {
    animation: glowMove 26s ease-in-out infinite;
  }

  /* subtle float on stats */
  @keyframes softFloat {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-4px);
    }
  }

  .stat-card {
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    animation: softFloat 14s ease-in-out infinite;
  }

  .stat-card:hover {
    transform: translateY(-4px);
    border-color: rgba(59,130,246,0.85);
    box-shadow: 0 25px 60px rgba(59,130,246,0.45);
  }

  /* card entry animation */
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

  /* order card hover */
  .order-card {
    transition:
      transform 0.28s ease,
      box-shadow 0.28s ease,
      border-color 0.28s ease,
      background 0.28s ease;
  }

  .order-card:hover {
    transform: translateY(-6px);
    border-color: rgba(59,130,246,0.9);
    box-shadow: 0 40px 100px -40px rgba(59,130,246,0.95);
  }

  /* timeline / steps */
  .step-dot {
    transition:
      transform 0.22s ease,
      box-shadow 0.22s ease,
      background 0.22s ease,
      color 0.22s ease;
  }

  @keyframes stepPop {
    0% {
      transform: scale(0.8);
      box-shadow: 0 0 0 0 rgba(59,130,246,0.0);
    }
    60% {
      transform: scale(1.1);
      box-shadow: 0 0 0 6px rgba(59,130,246,0.45);
    }
    100% {
      transform: scale(1);
      box-shadow: 0 0 0 0 rgba(59,130,246,0.0);
    }
  }

  .step-dot-completed {
    animation: stepPop 0.35s ease-out;
  }

  .timeline-connector {
    transition: background 0.25s ease, box-shadow 0.25s ease;
  }

  .timeline-connector-active {
    background: linear-gradient(to right, rgba(59,130,246,1), rgba(56,189,248,0.9));
    box-shadow: 0 0 10px rgba(59,130,246,0.8);
  }

  /* button micro-interactions */
  .btn-primary,
  .btn-danger,
  .btn-outline,
  .btn-outline-danger,
  .btn-ghost {
    transition:
      transform 0.16s ease,
      box-shadow 0.16s ease,
      filter 0.16s ease,
      background 0.16s ease,
      border-color 0.16s ease;
  }

  .btn-primary:hover,
  .btn-outline:hover,
  .btn-ghost:hover {
    transform: translateY(-1px) scale(1.01);
    box-shadow: 0 14px 30px -14px rgba(59,130,246,0.8);
    filter: brightness(1.03);
  }

  .btn-danger:hover,
  .btn-outline-danger:hover {
    transform: translateY(-1px) scale(1.01);
    box-shadow: 0 14px 30px -14px rgba(248,113,113,0.85);
    filter: brightness(1.04);
  }

  .btn-primary:active,
  .btn-danger:active,
  .btn-outline:active,
  .btn-outline-danger:active,
  .btn-ghost:active {
    transform: translateY(0) scale(0.99);
    box-shadow: none;
  }

  /* title + badge glow */
  @keyframes titleGlow {
    0%, 100% {
      text-shadow: 0 0 0 rgba(59,130,246,0);
    }
    50% {
      text-shadow: 0 0 18px rgba(59,130,246,0.9);
    }
  }

  .title-glow {
    animation: titleGlow 4.2s ease-in-out infinite;
  }

  @keyframes badgeGlow {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(16,185,129,0.4);
    }
    50% {
      box-shadow: 0 0 18px 0 rgba(16,185,129,0.9);
    }
  }

  .badge-glow {
    animation: badgeGlow 2.6s ease-in-out infinite;
  }
</style>
