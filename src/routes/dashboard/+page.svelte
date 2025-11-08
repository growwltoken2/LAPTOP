<script lang="ts">
  import { onMount } from 'svelte';
  export let data;

  onMount(() => {
    const ApexCharts = (window as any).ApexCharts;
    const chart = new ApexCharts(document.querySelector("#incomeChart"), {
      chart: {
        type: 'area',
        height: 300,
        toolbar: { show: false }
      },
      series: [{
        name: 'Income',
        data: data.incomeData.map(d => d.income)
      }],
      xaxis: {
        categories: data.incomeData.map(d => d.month)
      },
      colors: ['#22c55e'],
      stroke: {
        curve: 'smooth',
        width: 3
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.6,
          opacityTo: 0.1
        }
      }
    });
    chart.render();
  });
</script>

<svelte:head>
  <script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>
</svelte:head>

<div class="flex min-h-screen bg-gray-950 text-white">
  <!-- ✅ Sidebar -->
  <aside class="w-64 bg-gray-900 border-r border-gray-800 p-6 space-y-6">
    <h2 class="text-2xl font-bold text-green-400">Admin Panel</h2>
    <nav class="space-y-3 text-sm font-medium">
      <a href="/dashboard" class="block hover:text-green-400">📊 Dashboard</a>
      <a href="/orders" class="block hover:text-green-400">📦 Orders</a>
      <a href="/users" class="block hover:text-green-400">👥 Users</a>
      <a href="/homepage" class="block hover:text-blue-400">← Back to Store</a>
    </nav>
  </aside>

  <!-- ✅ Main Content -->
  <main class="flex-1 p-10">
    <h1 class="text-3xl font-bold text-blue-400 mb-6">📊 Income Overview</h1>
    <p class="mb-4 text-gray-300">Welcome back, <strong>{data.user.username}</strong></p>

    <div class="bg-gray-900 p-6 rounded-xl border border-gray-800 shadow-lg">
      <div id="incomeChart" class="w-full h-[300px]"></div>
      <p class="mt-6 text-right font-bold text-green-400 text-xl">
        Total: ₱{data.incomeData.reduce((sum, e) => sum + e.income, 0).toLocaleString()}
      </p>
    </div>
  </main>
</div>