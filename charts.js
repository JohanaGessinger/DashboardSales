const ctx = document.getElementById('ventasTiempoChart').getContext('2d');
const ctx2 = document.getElementById('line chart').getContext('2d');
const ctx3 = document.getElementById('pie chart').getContext('2d');

// Datos inventados por tipo de cliente
const datasetByCliente = {
  all: [62000, 92000, 81000, 89000],
  female_member: [30000, 45000, 40000, 42000],
  female_no_member: [10000, 15000, 13000, 14000],
  male_member: [15000, 25000, 22000, 24000],
  male_no_member: [7000, 7000, 6000, 8000]
};
const datasetByMonth = {
  all: [62000, 92000, 81000],
  female_member: [30000, 45000,13000],
  female_no_member: [10000, 15000, 13000],
  male_member: [15000, 25000, 22000],
  male_no_member: [7000, 7000, 6000]
};
// Nuevos datos para el gráfico de categorías de compras
const datasetByCategory = {
  all: [35000, 28000, 42000, 19000, 31000],
  female_member: [18000, 15000, 22000, 10000, 16000],
  female_no_member: [6000, 5000, 8000, 3000, 5000],
  male_member: [8000, 6000, 9000, 4000, 7000],
  male_no_member: [3000, 2000, 3000, 2000, 3000]
};

const colores = ['#2ecc71', '#00ff00', '#2ecc71', '#27ae60'];
const coloresPie = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6'];


const chart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM'],
    datasets: [{
      label: 'Sales',
      data: datasetByCliente["all"],
      backgroundColor: colores
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => `${ctx.parsed.y.toLocaleString()} K`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: value => value.toLocaleString()
        }
      }
    }
  }
});

//gráfico2
const chart2 = new Chart(ctx2, {
  type: 'line',
  data: {
    labels: ['January', 'February', 'March'],
    datasets: [{
      label: 'Average raiting',
      data: datasetByMonth["all"],
      backgroundColor: colores
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx2 => `${ctx2.parsed.y.toLocaleString()} K`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: value => value.toLocaleString()
        }
      }
    }
  }
});
// Gráfico 3 - Torta/Pie (Distribución por Categorías)
const chart3 = new Chart(ctx3, {
  type: 'pie',
  data: {
    labels: ['Electronics', 'Clouting', 'Food', 'Home', 'Sports'],
    datasets: [{
      label: 'Sales by Category (USD)',
      data: datasetByCategory["all"],
      backgroundColor: coloresPie,
      borderColor: '#fff',
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { 
        display: true,
        position: 'right'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = Math.round((value / total) * 100);
            return `${label}: ${value.toLocaleString()} USD (${percentage}%)`;
          }
        }
      }
    }
  }
});

// Filtro dinámico
const filtroSelect = document.getElementById('filtroCliente');

//intento 
function updateChart() {
    const seleccionado = filtroSelect.value;
  // Actualiza los datos según la selección
    chart.data.datasets[0].data = datasetByCliente[seleccionado];
    chart2.data.datasets[0].data = datasetByMonth[seleccionado];
     chart3.data.datasets[0].data = datasetByCategory[seleccionado];
  // Refresca el gráfico en pantalla
    chart.update();
    chart2.update();
    chart3.update();
}
// Asocia el evento "change" al filtro
filtroSelect.addEventListener('change', updateChart)