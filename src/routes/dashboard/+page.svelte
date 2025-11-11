<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  export let data: {
    user: { id: string; username: string };
    incomeData: { month: string; income: number; monthIndex: number }[];
    totalIncome: number;
    averageIncome: number;
    bestMonth: { month: string; income: number; monthIndex: number } | null;
    dataPoints: number;
  };

  const formatPhp = (amount: number) =>
    `₱${Math.round(amount ?? 0).toLocaleString('en-US')}`;

  let destroyers: (() => void)[] = [];

  onMount(() => {
    const ApexCharts = (window as any).ApexCharts;
    if (!ApexCharts || !data.incomeData.length) return;

    const lineEl = document.querySelector('#incomeChart') as HTMLElement | null;
    const barEl = document.querySelector('#incomeBarChart') as HTMLElement | null;

    if (!lineEl || !barEl) return;

    const months = data.incomeData.map((m) => m.month);
    const incomes = data.incomeData.map((m) => m.income);

    const lineChart = new ApexCharts(lineEl, {
      chart: {
        type: 'area',
        height: 260,
        toolbar: { show: false },
        foreColor: '#94a3b8',
        fontFamily: '"Inter", "Roboto", system-ui, sans-serif',
        background: 'transparent',
        animations: {
          enabled: true,
          easing: 'easeinout',
          speed: 700,
          animateGradually: { enabled: true, delay: 250 },
          dynamicAnimation: { enabled: true, speed: 400 }
        }
      },
      series: [
        {
          name: 'Income (₱)',
          data: incomes
        }
      ],
      xaxis: {
        categories: months,
        axisBorder: { show: false },
        axisTicks: { show: false },
        tooltip: { enabled: false }
      },
      yaxis: {
        labels: {
          formatter: (val: number) => `₱${Math.round(val).toLocaleString('en-US')}`
        }
      },
      markers: {
        size: 5,
        colors: ['#0f172a'],
        strokeColors: '#34d399',
        strokeWidth: 2,
        hover: { sizeOffset: 2 }
      },
      dataLabels: { enabled: false },
      colors: ['#34d399'],
      stroke: { curve: 'smooth', width: 3 },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.05,
          stops: [0, 35, 100]
        }
      },
      grid: {
        borderColor: 'rgba(148,163,184,0.18)',
        strokeDashArray: 4,
        padding: { left: 12, right: 12 }
      },
      tooltip: {
        theme: 'dark',
        y: {
          formatter: (val: number) => `₱${Math.round(val).toLocaleString('en-US')}`
        }
      }
    });

    const barChart = new ApexCharts(barEl, {
      chart: {
        type: 'bar',
        height: 260,
        toolbar: { show: false },
        foreColor: '#94a3b8',
        fontFamily: '"Inter", "Roboto", system-ui, sans-serif',
        background: 'transparent',
        animations: {
          enabled: true,
          easing: 'easeinout',
          speed: 650
        }
      },
      series: [
        {
          name: 'Income (₱)',
          data: incomes
        }
      ],
      xaxis: {
        categories: months,
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: {
        labels: {
          formatter: (val: number) => `₱${Math.round(val).toLocaleString('en-US')}`
        }
      },
      plotOptions: {
        bar: {
          borderRadius: 10,
          columnWidth: '38%',
          distributed: false,
          colors: {
            backgroundBarColors: ['rgba(148,163,184,0.18)'],
            backgroundBarOpacity: 0.25
          }
        }
      },
      dataLabels: { enabled: false },
      colors: ['#38bdf8'],
      grid: {
        borderColor: 'rgba(148,163,184,0.18)',
        strokeDashArray: 4,
        padding: { left: 12, right: 12 }
      },
      tooltip: {
        theme: 'dark',
        y: {
          formatter: (val: number) => `₱${Math.round(val).toLocaleString('en-US')}`
        }
      }
    });

    lineChart.render();
    barChart.render();

    destroyers = [
      () => lineChart.destroy(),
      () => barChart.destroy()
    ];
  });

  onDestroy(() => {
    destroyers.forEach((destroy) => destroy?.());
    destroyers = [];
  });
</script>

<svelte:head>
  <script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>
</svelte:head>

<div class="relative flex min-h-screen overflow-hidden bg-slate-950 text-white">
  <!-- moving glow background -->
  <div
    class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(88,28,135,0.3),_transparent_45%)] bg-float"
  ></div>

  <!-- SIDEBAR -->
  <aside class="relative z-10 hidden w-64 border-r border-slate-800 bg-slate-950/95 p-6 md:block">
    <div class="animate-glow">
      <h2 class="text-2xl font-extrabold tracking-tight text-emerald-400">
        Admin Panel
      </h2>
      <p class="mt-1 text-xs text-slate-400">
        Monitor your gaming laptop shop.
      </p>
    </div>

    <nav class="mt-6 space-y-2 text-sm font-medium">
      <a
        href="/dashboard"
        class="flex items-center justify-between rounded-xl border border-emerald-400/60 bg-emerald-500/10 px-3 py-2 text-emerald-300 shadow-[0_0_25px_rgba(16,185,129,0.4)]"
      >
        <span>📊 Dashboard</span>
        <span class="text-[10px] uppercase tracking-[0.2em]">Live</span>
      </a>
      <a
        href="/Track"
        class="sidebar-link"
      >
        📈 Track Orders
      </a>
      <a
        href="/Users"
        class="sidebar-link"
      >
        👥 Users
      </a>
      <a
        href="/feedback"
        class="sidebar-link"
      >
        📝 Feedback
      </a>
      <a
        href="/homepage"
        class="sidebar-link !text-sky-300 !bg-sky-950/40 hover:!bg-sky-900/60"
      >
        ← Back to Store
      </a>
    </nav>
  </aside>

  <!-- MAIN -->
  <main class="relative z-10 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-10">
    <!-- top bar (for small screens, also shows who is logged in) -->
    <header class="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
      <div class="fade-in-up">
        <p class="text-xs text-slate-400">
          Admin:
          <span class="font-semibold text-emerald-300">
            {data.user.username}
          </span>
        </p>
        <h1 class="mt-2 flex items-center gap-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sky-400/60 bg-sky-500/10"
          >
            💹
          </span>
          Income Analytics
        </h1>
        <p class="mt-2 max-w-xl text-sm text-slate-400">
          Track how much your gaming laptop shop earns each month, spot trends, and see which months performed the best.
        </p>
      </div>

      <!-- quick summary pill -->
      <div class="fade-in-up flex flex-col items-end gap-2 text-right text-xs text-slate-400">
        <span class="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1">
          <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
          <span class="uppercase tracking-[0.2em]">Realtime view</span>
        </span>
        <span class="hidden text-[11px] sm:inline">
          Data points: <span class="font-semibold text-slate-100">{data.dataPoints}</span>
        </span>
      </div>
    </header>

    <!-- STATS CARDS -->
    <section class="fade-in-up mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div class="card-pop stats-card rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Total Income
        </p>
        <p class="mt-3 text-3xl font-extrabold text-emerald-400">
          {formatPhp(data.totalIncome)}
        </p>
        <p class="mt-1 text-[11px] text-slate-500">
          Sum of all months currently tracked.
        </p>
      </div>

      <div class="card-pop stats-card rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Average / Month
        </p>
        <p class="mt-3 text-2xl font-bold text-emerald-300">
          {formatPhp(data.averageIncome)}
        </p>
        <p class="mt-1 text-[11px] text-slate-500">
          Helpful for seeing overall consistency.
        </p>
      </div>

      <div class="card-pop stats-card rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Best Month
        </p>
        {#if data.bestMonth}
          <p class="mt-3 text-xl font-semibold text-sky-300">
            {data.bestMonth.month}
          </p>
          <p class="mt-1 text-[11px] text-slate-500">
            {formatPhp(data.bestMonth.income)} in laptop sales.
          </p>
        {:else}
          <p class="mt-3 text-sm text-slate-400">
            No data yet.
          </p>
        {/if}
      </div>

      <div class="card-pop stats-card rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Data Points
        </p>
        <p class="mt-3 text-2xl font-bold text-emerald-300">
          {data.dataPoints}
        </p>
        <p class="mt-1 text-[11px] text-slate-500">
          Number of months in your dataset.
        </p>
      </div>
    </section>

    <!-- CHARTS -->
    <section class="fade-in-up mb-10">
      <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 class="text-base font-semibold text-white sm:text-lg">
          Performance of your gaming laptop sales
        </h2>
        <span
          class="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300"
        >
          Deals
          <span class="relative inline-flex h-4 w-7 items-center rounded-full bg-slate-700">
            <span class="absolute right-[2px] h-3 w-3 rounded-full bg-emerald-400"></span>
          </span>
          Income
        </span>
      </div>

      {#if data.incomeData.length === 0}
        <div
          class="mt-4 rounded-2xl border border-dashed border-slate-700 bg-slate-900/80 p-8 text-center"
        >
          <p class="text-sm text-slate-300">
            No income data yet. Once orders start coming in, you’ll see trend and comparison charts here.
          </p>
        </div>
      {:else}
        <div class="mt-4 grid gap-6 lg:grid-cols-2">
          <div
            class="chart-card rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-950/95 via-slate-950/90 to-slate-950/80 p-6 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] sm:p-7"
          >
            <p class="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Trend of income over time
            </p>
            <div id="incomeChart" class="h-[260px] w-full"></div>
          </div>

          <div
            class="chart-card rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-950/95 via-slate-950/90 to-slate-950/80 p-6 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] sm:p-7"
          >
            <div class="mb-3 flex items-center justify-between gap-2">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Comparison of income by month
              </p>
              <span
                class="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-300"
              >
                All months
              </span>
            </div>
            <div id="incomeBarChart" class="h-[260px] w-full"></div>
          </div>
        </div>
      {/if}
    </section>

    <!-- MONTH BREAKDOWN -->
    <section class="fade-in-up mb-6">
      <div
        class="rounded-3xl border border-slate-800 bg-slate-950/95 p-6 shadow-[0_25px_80px_-40px_rgba(15,23,42,0.9)] sm:p-8"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="mb-1 text-lg font-semibold text-white sm:text-xl">
              Month Breakdown
            </h3>
            <p class="text-xs text-slate-400">
              Quick summary of each month’s performance.
            </p>
          </div>
          {#if data.incomeData.length > 0}
            <span
              class="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-300"
            >
              {data.incomeData.length} month{data.incomeData.length === 1 ? '' : 's'} tracked
            </span>
          {/if}
        </div>

        {#if data.incomeData.length === 0}
          <p class="mt-4 text-sm text-slate-400">
            No months to display yet. Start selling to build this history.
          </p>
        {:else}
          <div class="mt-4 space-y-3">
            {#each data.incomeData as month, i}
              <div
                class="order-row flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3"
              >
                <div>
                  <p class="text-sm font-semibold text-white">
                    {month.month}
                  </p>
                  <p class="text-[11px] text-slate-500">
                    Gaming laptop sales this month.
                  </p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-semibold text-emerald-300">
                    {formatPhp(month.income)}
                  </p>
                  {#if data.bestMonth && data.bestMonth.monthIndex === month.monthIndex}
                    <p class="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-amber-300">
                      Best month
                    </p>
                  {/if}
                </div>
              </div>
            {/each}
          </div>
        {/if}
      </div>
    </section>
  </main>
</div>

<style>
  /* background subtle float */
  @keyframes bgFloat {
    0% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    50% {
      transform: translateY(-10px) scale(1.02);
      opacity: 0.95;
    }
    100% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
  }

  .bg-float {
    animation: bgFloat 26s ease-in-out infinite;
  }

  /* sidebar links */
  .sidebar-link {
    display: block;
    border-radius: 0.75rem;
    padding: 0.5rem 0.75rem;
    color: rgb(148 163 184);
    transition:
      background 0.18s ease,
      color 0.18s ease,
      transform 0.18s ease;
  }

  .sidebar-link:hover {
    background: rgb(30 64 175 / 0.3);
    color: rgb(45 212 191);
    transform: translateX(2px);
  }

  /* fade in up sections */
  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(18px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .fade-in-up {
    animation: fade-in-up 0.4s ease-out;
  }

  /* stat cards */
  @keyframes card-pop {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .card-pop {
    animation: card-pop 0.35s ease-out;
  }

  .stats-card {
    transition:
      transform 0.22s ease,
      box-shadow 0.22s ease,
      border-color 0.22s ease;
  }

  .stats-card:hover {
    transform: translateY(-4px);
    border-color: rgba(56, 189, 248, 0.9);
    box-shadow: 0 22px 60px -30px rgba(56, 189, 248, 0.8);
  }

  /* chart cards hover */
  .chart-card {
    transition:
      transform 0.22s ease,
      box-shadow 0.22s ease,
      border-color 0.22s ease,
      background 0.22s ease;
  }

  .chart-card:hover {
    transform: translateY(-4px);
    border-color: rgba(129, 140, 248, 0.9);
    box-shadow: 0 26px 80px -40px rgba(129, 140, 248, 0.9);
  }

  /* title / header glow */
  @keyframes glow {
    0% {
      text-shadow: 0 0 0 rgba(34, 197, 94, 0);
    }
    50% {
      text-shadow: 0 0 14px rgba(34, 197, 94, 0.7);
    }
    100% {
      text-shadow: 0 0 0 rgba(34, 197, 94, 0);
    }
  }

  .animate-glow {
    animation: glow 3s ease-in-out infinite;
  }

  /* month rows */
  @keyframes row-slide {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .order-row {
    animation: row-slide 0.25s ease-out;
    transition:
      transform 0.18s ease,
      border-color 0.18s ease,
      box-shadow 0.18s ease,
      background 0.18s ease;
  }

  .order-row:hover {
    transform: translateY(-2px);
    border-color: rgba(16, 185, 129, 0.8);
    background: rgb(15 23 42);
    box-shadow: 0 14px 40px -24px rgba(16, 185, 129, 0.7);
  }
</style>
