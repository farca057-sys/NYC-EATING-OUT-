document.addEventListener("DOMContentLoaded", () => {
  const eatingColor = "#f28c3a";
  const shoppingColor = "#4b8ef5";

  // 1) Income donuts

  const donutOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const label = ctx.label || "";
            const value = ctx.raw;
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = Math.round((value / total) * 100);
            return `${label}: $${value.toLocaleString()} (${pct}%)`;
          },
        },
      },
    },
    cutout: "70%",
    hoverOffset: 6,
  };

  new Chart(document.getElementById("donutLow"), {
    type: "doughnut",
    data: {
      labels: ["Eating out", "Shopping"],
      datasets: [
        {
          data: [1800, 2700],
          backgroundColor: [eatingColor, shoppingColor],
          borderWidth: 0,
        },
      ],
    },
    options: donutOptions,
  });

  new Chart(document.getElementById("donutMid"), {
    type: "doughnut",
    data: {
      labels: ["Eating out", "Shopping"],
      datasets: [
        {
          data: [5500, 4500],
          backgroundColor: [eatingColor, shoppingColor],
          borderWidth: 0,
        },
      ],
    },
    options: donutOptions,
  });

  new Chart(document.getElementById("donutHigh"), {
    type: "doughnut",
    data: {
      labels: ["Eating out", "Shopping"],
      datasets: [
        {
          data: [13000, 7000],
          backgroundColor: [eatingColor, shoppingColor],
          borderWidth: 0,
        },
      ],
    },
    options: donutOptions,
  });

  // Stacked income comparison

  const incomeStackedCtx = document.getElementById("incomeStacked");
  new Chart(incomeStackedCtx, {
    type: "bar",
    data: {
      labels: ["Low income", "Middle income", "High income"],
      datasets: [
        {
          label: "Eating out",
          data: [40, 55, 65],
          backgroundColor: eatingColor,
          stack: "spend",
        },
        {
          label: "Shopping",
          data: [60, 45, 35],
          backgroundColor: shoppingColor,
          stack: "spend",
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
        },
        y: {
          stacked: true,
          beginAtZero: true,
          max: 100,
          title: { display: true, text: "Share of spending (%)" },
          ticks: {
            callback: (value) => value + "%",
          },
          grid: { color: "rgba(0,0,0,0.05)" },
        },
      },
      plugins: {
        legend: {
          labels: { usePointStyle: true },
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${ctx.raw}%`,
          },
        },
      },
    },
  });

  // 2) Restaurant scatter

  const scatterCtx = document.getElementById("restaurantScatter");
  new Chart(scatterCtx, {
    type: "scatter",
    data: {
      datasets: [
        {
          label: "Other cities",
          data: [
            { x: 22, y: 120, city: "Los Angeles" },
            { x: 25, y: 125, city: "Miami" },
            { x: 20, y: 110, city: "Chicago" },
            { x: 15, y: 95, city: "Dallas" },
          ],
          pointRadius: 4,
          pointHoverRadius: 6,
          backgroundColor: "rgba(75, 142, 245, 0.8)",
        },
        {
          label: "NYC",
          data: [{ x: 30, y: 135, city: "NYC" }],
          pointRadius: 6,
          pointHoverRadius: 8,
          backgroundColor: eatingColor,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          title: { display: true, text: "Restaurants per 10,000 residents" },
          grid: { color: "rgba(0,0,0,0.04)" },
        },
        y: {
          title: { display: true, text: "Eating out index (US = 100)" },
          grid: { color: "rgba(0,0,0,0.04)" },
        },
      },
      plugins: {
        legend: {
          labels: { usePointStyle: true },
        },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const item = ctx.raw;
              return `${item.city}: ${item.x} restaurants / 10K, index ${item.y}`;
            },
          },
        },
      },
    },
  });

  // 3) Apartment sizes bar chart

  const aptCtx = document.getElementById("apartmentBars");
  new Chart(aptCtx, {
    type: "bar",
    data: {
      labels: ["NYC", "U.S. Avg", "Los Angeles", "Miami", "Dallas"],
      datasets: [
        {
          label: "Avg apartment size (sq ft)",
          data: [750, 882, 800, 820, 950],
          backgroundColor: (ctx) => {
            const index = ctx.dataIndex;
            return index === 0 ? "#f76b1c" : "rgba(242, 140, 58, 0.8)";
          },
          borderRadius: 10,
          borderSkipped: false,
          maxBarThickness: 60,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          title: { display: true, text: "Square feet" },
          grid: { color: "rgba(0,0,0,0.04)" },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.label}: ${ctx.raw} sq ft`,
          },
        },
      },
    },
  });
});

