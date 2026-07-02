import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, CategoryScale, Filler, LinearScale, LineElement, PointElement, Tooltip, Legend);

export function LineChart({
  labels,
  tempData,
  humidityData,
  title = 'Weather Trends',
  primaryLabel = 'Temperature',
  secondaryLabel = 'Humidity'
}) {
  const datasets = [
    {
      label: primaryLabel,
      data: tempData,
      borderColor: '#1f73b7',
      backgroundColor: 'rgba(31, 115, 183, 0.18)',
      tension: 0.38,
      fill: true,
      pointRadius: 2
    }
  ];

  if (humidityData) {
    datasets.push({
      label: secondaryLabel,
      data: humidityData,
      borderColor: '#ff914d',
      backgroundColor: 'rgba(255, 145, 77, 0.14)',
      tension: 0.38,
      fill: true,
      pointRadius: 2
    });
  }

  const data = { labels, datasets };

  return <Line data={data} options={{ responsive: true, plugins: { legend: { position: 'bottom' }, title: { display: true, text: title } } }} />;
}

export function PieChart({ labels, values, colors, title = 'Expense Breakdown' }) {
  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors,
        borderWidth: 0
      }
    ]
  };

  return <Pie data={data} options={{ responsive: true, plugins: { legend: { position: 'bottom' }, title: { display: true, text: title } } }} />;
}
