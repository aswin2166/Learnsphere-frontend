import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ProgressChart() {

  const data = {
    labels: ["Courses", "Students", "Enrollments"],
    datasets: [
      {
        label: "Platform Data",
        data: [10, 50, 120],
        backgroundColor: "rgba(75,192,192,0.6)"
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" }
    }
  };

  return (
    <div style={{width:"500px"}}>
      <Bar data={data} options={options}/>
    </div>
  );
}

export default ProgressChart;