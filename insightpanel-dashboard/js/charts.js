/**
 * InsightPanel - Chart Configurations
 * Manages Chart.js integrations with real-time Dark/Light theme switching
 */

let revenueChartInstance = null;
let trafficChartInstance = null;
let visitorsChartInstance = null;

document.addEventListener('DOMContentLoaded', () => {
  // Check if Chart.js is loaded
  if (typeof Chart === 'undefined') {
    console.warn('Chart.js CDN is not loaded.');
    return;
  }

  // Initialize charts present on the page
  initPageCharts();

  // Watch for theme changes via MutationObserver on body class
  const themeObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.attributeName === 'class') {
        updateChartThemes();
      }
    });
  });
  
  themeObserver.observe(document.body, { 
    attributes: true, 
    attributeFilter: ['class'] 
  });
});

/**
 * Gets color configurations matching the current active theme
 */
function getChartThemeColors() {
  const isDark = document.body.classList.contains('dark-mode');
  
  return {
    grid: isDark ? '#1f2937' : '#f1f5f9',
    text: isDark ? '#9ca3af' : '#64748b',
    primary: isDark ? '#3b82f6' : '#2563eb',
    primaryLight: isDark ? 'rgba(59, 130, 246, 0.15)' : 'rgba(37, 99, 235, 0.06)',
    danger: isDark ? '#f87171' : '#ef4444',
    dangerLight: isDark ? 'rgba(248, 113, 113, 0.15)' : 'rgba(239, 68, 68, 0.05)',
    doughnut: [
      isDark ? '#3b82f6' : '#2563eb', // Blue
      '#06b6d4',                      // Cyan
      '#10b981',                      // Green
      '#f59e0b'                       // Yellow/Orange
    ],
    doughnutBorders: isDark ? '#111827' : '#ffffff',
    tooltipBg: isDark ? '#1e293b' : '#ffffff',
    tooltipBorder: isDark ? '#334155' : '#e2e8f0',
    tooltipText: isDark ? '#f9fafb' : '#0f172a'
  };
}

/**
 * Common Chart.js styling configurations
 */
function getChartCommonOptions(colors) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false // We use custom legends / titles
      },
      tooltip: {
        backgroundColor: colors.tooltipBg,
        titleColor: colors.tooltipText,
        bodyColor: colors.text,
        borderColor: colors.tooltipBorder,
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        titleFont: {
          family: 'Inter',
          size: 13,
          weight: '600'
        },
        bodyFont: {
          family: 'Inter',
          size: 12
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: colors.text,
          font: {
            family: 'Inter',
            size: 11
          }
        }
      },
      y: {
        grid: {
          color: colors.grid,
          drawBorder: false
        },
        ticks: {
          color: colors.text,
          font: {
            family: 'Inter',
            size: 11
          }
        }
      }
    }
  };
}

/**
 * Initializes page-specific charts
 */
function initPageCharts() {
  const colors = getChartThemeColors();

  // 1. Dashboard Revenue vs Expenses Line Chart
  const revenueCanvas = document.getElementById('revenueChart');
  if (revenueCanvas) {
    const ctx = revenueCanvas.getContext('2d');
    
    // Dataset for Revenue and Expenses
    const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const revenueData = [12000, 19000, 15000, 24000, 22000, 30000, 28000, 35000, 32000, 42000, 38000, 45002];
    const expensesData = [8000, 11000, 9500, 14000, 13000, 18000, 15000, 21000, 17500, 23000, 19000, 24000];

    revenueChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Revenue',
            data: revenueData,
            borderColor: colors.primary,
            backgroundColor: colors.primaryLight,
            fill: true,
            tension: 0.35,
            borderWidth: 3,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: colors.primary,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2
          },
          {
            label: 'Expenses',
            data: expensesData,
            borderColor: colors.danger,
            backgroundColor: colors.dangerLight,
            fill: true,
            tension: 0.35,
            borderWidth: 3,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: colors.danger,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2
          }
        ]
      },
      options: getChartCommonOptions(colors)
    });

    // Handle line chart dataset toggles
    setupLineChartToggles(revenueChartInstance);
  }

  // 2. Dashboard Traffic Doughnut Chart
  const trafficCanvas = document.getElementById('trafficChart');
  if (trafficCanvas) {
    const ctx = trafficCanvas.getContext('2d');
    
    trafficChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Organic Search', 'Direct Traffic', 'Social Media', 'Email Campaigns'],
        datasets: [{
          data: [45, 25, 20, 10],
          backgroundColor: colors.doughnut,
          borderColor: colors.doughnutBorders,
          borderWidth: 2,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%',
        plugins: {
          legend: {
            display: false // Use custom legend markup below the chart
          },
          tooltip: {
            backgroundColor: colors.tooltipBg,
            titleColor: colors.tooltipText,
            bodyColor: colors.text,
            borderColor: colors.tooltipBorder,
            borderWidth: 1,
            padding: 12,
            boxPadding: 6,
            titleFont: {
              family: 'Inter',
              size: 13,
              weight: '600'
            },
            bodyFont: {
              family: 'Inter',
              size: 12
            },
            callbacks: {
              label: function(context) {
                return ` ${context.label}: ${context.raw}%`;
              }
            }
          }
        }
      }
    });
  }

  // 3. Analytics 30-day Visitors Area Chart
  const visitorsCanvas = document.getElementById('visitorsChart');
  if (visitorsCanvas) {
    const ctx = visitorsCanvas.getContext('2d');
    
    // Generate mock dates and visitor count
    const dates = [];
    const visitorData = [];
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - 30);
    
    for (let i = 0; i <= 30; i++) {
      const nextDate = new Date(baseDate);
      nextDate.setDate(baseDate.getDate() + i);
      dates.push(nextDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
      
      // Random fluctuations around a baseline (e.g. 5000 to 9000 visitors)
      const isWeekend = nextDate.getDay() === 0 || nextDate.getDay() === 6;
      const baseVal = isWeekend ? 4500 : 7000;
      visitorData.push(baseVal + Math.floor(Math.random() * 2500));
    }

    // Set line gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, colors.primaryLight);
    gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');

    visitorsChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dates,
        datasets: [{
          label: 'Daily Visitors',
          data: visitorData,
          borderColor: colors.primary,
          backgroundColor: gradient,
          fill: true,
          tension: 0.3,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointBackgroundColor: colors.primary,
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2
        }]
      },
      options: getChartCommonOptions(colors)
    });
  }
}

/**
 * Hook up buttons to show/hide datasets on line chart
 */
function setupLineChartToggles(chart) {
  const toggles = document.querySelectorAll('.chart-toggle-btn');
  if (!toggles) return;

  toggles.forEach(btn => {
    btn.addEventListener('click', () => {
      toggles.forEach(t => t.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.getAttribute('data-chart-mode');
      
      if (mode === 'revenue') {
        chart.setDatasetVisibility(0, true);
        chart.setDatasetVisibility(1, false);
      } else if (mode === 'expenses') {
        chart.setDatasetVisibility(0, false);
        chart.setDatasetVisibility(1, true);
      } else {
        chart.setDatasetVisibility(0, true);
        chart.setDatasetVisibility(1, true);
      }
      
      chart.update();
    });
  });
}

/**
 * Re-applies grid lines, text colors and background parameters after theme changes
 */
function updateChartThemes() {
  const colors = getChartThemeColors();

  // Update Line Chart (Revenue / Expenses)
  if (revenueChartInstance) {
    const chart = revenueChartInstance;
    
    // Update lines, borders, grid colors
    chart.options.scales.x.ticks.color = colors.text;
    chart.options.scales.y.ticks.color = colors.text;
    chart.options.scales.y.grid.color = colors.grid;
    chart.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
    chart.options.plugins.tooltip.titleColor = colors.tooltipText;
    chart.options.plugins.tooltip.borderColor = colors.tooltipBorder;

    // Colors of datasets
    chart.data.datasets[0].borderColor = colors.primary;
    chart.data.datasets[0].backgroundColor = colors.primaryLight;
    chart.data.datasets[0].pointBackgroundColor = colors.primary;

    chart.data.datasets[1].borderColor = colors.danger;
    chart.data.datasets[1].backgroundColor = colors.dangerLight;
    chart.data.datasets[1].pointBackgroundColor = colors.danger;

    chart.update();
  }

  // Update Doughnut Chart (Traffic Sources)
  if (trafficChartInstance) {
    const chart = trafficChartInstance;
    chart.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
    chart.options.plugins.tooltip.titleColor = colors.tooltipText;
    chart.options.plugins.tooltip.borderColor = colors.tooltipBorder;
    chart.data.datasets[0].borderColor = colors.doughnutBorders;
    chart.data.datasets[0].backgroundColor = colors.doughnut;
    chart.update();
  }

  // Update Area Chart (Daily Visitors)
  if (visitorsChartInstance) {
    const chart = visitorsChartInstance;
    const ctx = document.getElementById('visitorsChart').getContext('2d');
    
    // Create new gradient with dark/light specific transparent levels
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, colors.primaryLight);
    gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');

    chart.options.scales.x.ticks.color = colors.text;
    chart.options.scales.y.ticks.color = colors.text;
    chart.options.scales.y.grid.color = colors.grid;
    chart.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
    chart.options.plugins.tooltip.titleColor = colors.tooltipText;
    chart.options.plugins.tooltip.borderColor = colors.tooltipBorder;

    chart.data.datasets[0].borderColor = colors.primary;
    chart.data.datasets[0].backgroundColor = gradient;
    chart.data.datasets[0].pointBackgroundColor = colors.primary;
    chart.update();
  }
}
