document.addEventListener("DOMContentLoaded", () => {
  const rows = document.querySelectorAll("tbody tr");

  rows.forEach((row) => {
    const changeCell = row.querySelector(".table-column-480 div");

    if (!changeCell) return;

     if (changeCell.classList.contains("text-positive")) {
      
      row.querySelectorAll("td:not(.table-column-240)").forEach(td => {
        td.style.backgroundColor = "#e6f9ed"; 
      });
    } else if (changeCell.classList.contains("text-negative")) {
      
      row.querySelectorAll("td:not(.table-column-240)").forEach(td => {
        td.style.backgroundColor = "#ffeaea";
      });
    }
  });
});



document.addEventListener("DOMContentLoaded", async () => {
  const tableBody = document.querySelector("tbody");
  tableBody.innerHTML = "<tr><td colspan='6'>Загрузка данных...</td></tr>";

  try {
    const response = await fetch("api/get_reports.php");
    const data = await response.json();

    tableBody.innerHTML = "";

    data.forEach((row) => {
      const changeColor =
        row.change_percent > 0
          ? "bg-green-100"
          : row.change_percent < 0
          ? "bg-red-100"
          : "bg-gray-100";

      const sign = row.change_percent > 0 ? "+" : "";

      
      const randomData = Array.from({ length: 7 }, () =>
        Math.floor(Math.random() * 100)
      );

      tableBody.innerHTML += `
        <tr class="row-item border-b border-border-light dark:border-border-dark hover:bg-gray-50 cursor-pointer" 
            data-chart="${randomData.join(",")}"
            data-change="${row.change_percent}">
          <td class="table-column-120 h-[64px] px-4 py-2 text-sm font-medium flex items-center gap-2">${row.metric}</td>
          <td class="px-4 py-2 text-sm text-right">${row.yesterday} </td>
          <td class="px-4 py-2 text-sm text-center">
            <div class="inline-flex items-center justify-center rounded-full text-xs font-bold px-2.5 py-1 ${
              row.change_percent > 0
                ? "text-green-600 bg-green-50"
                : row.change_percent < 0
                ? "text-red-600 bg-red-50"
                : "text-gray-600 bg-gray-50"
            }">
              ${sign}${row.change_percent}%
            </div>
          </td>
          <td class="px-4 py-2 text-sm text-right">${row.weekday_value} </td>
          <td class="px-4 py-2 text-sm text-right">${row.week_ago_value} </td>
          <td class="px-4 py-2 text-sm text-right  font-bold">15248</td>
        </tr>`;
    });

    
    initializeRowEvents();
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);
    tableBody.innerHTML =
      "<tr><td colspan='6'>Ошибка загрузки данных.</td></tr>";
  }
});


function initializeRowEvents() {
  document.querySelectorAll(".row-item").forEach((row) => {
    let chartContainer = null;

    row.addEventListener("click", () => {
      const existing = row.nextElementSibling;
      if (existing && existing.classList.contains("chart-row")) {
        existing.remove(); 
        return;
      }

      const data = row.dataset.chart.split(",").map(Number);
      const canvasId = `chart-${Math.random().toString(36).substr(2, 9)}`;

      chartContainer = document.createElement("tr");
      chartContainer.className = "chart-row";
      chartContainer.innerHTML = `
        <td colspan="6">
          <canvas id="${canvasId}" height="80"></canvas>
        </td>
      `;

      row.after(chartContainer);

      const ctx = document.getElementById(canvasId).getContext("2d");

      new Chart(ctx, {
        type: "line",
        data: {
          labels: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
          datasets: [
            {
              label: "Тренд",
              data: data,
              fill: true,
              borderColor: "#3b82f6",
              backgroundColor: "rgba(59,130,246,0.1)",
              tension: 0.4,
              pointRadius: 3,
            },
          ],
        },
        options: {
          plugins: { legend: { display: false } },
          scales: { x: { display: false }, y: { display: false } },
        },
      });
    });

   
    row.style.cursor = "pointer";
  });
}




