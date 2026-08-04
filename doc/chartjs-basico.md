# Chart.js basics: how it works

This guide shows the Chart.js essentials in a direct way.

## What is Chart.js

Chart.js is a JavaScript library for creating charts inside a `<canvas>` element.
It turns raw data into visualizations such as bar, line, pie, and more.

## Simple flow

1. Define the chart type (`bar`, `line`, `pie`, etc.).
2. Provide data (`labels` and `datasets`).
3. Configure visual options (`options`).
4. Create the chart instance with `new Chart(...)`.

## Minimal structure

```js
const config = {
  type: 'bar',
  data: {
    labels: ['January', 'February', 'March'],
    datasets: [
      {
        label: 'Sales',
        data: [12, 19, 7]
      }
    ]
  },
  options: {
    responsive: true
  }
};
```

## Quick example (plain JavaScript)

HTML:

```html
<canvas id="salesChart"></canvas>
```

JavaScript:

```js
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

const canvas = document.getElementById('salesChart');

new Chart(canvas, {
  type: 'bar',
  data: {
    labels: ['January', 'February', 'March', 'April'],
    datasets: [
      {
        label: 'Sales',
        data: [40, 55, 32, 68],
        backgroundColor: ['#0ea5e9', '#14b8a6', '#f59e0b', '#ef4444']
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Sales by month'
      },
      legend: {
        position: 'bottom'
      }
    }
  }
});
```

## Angular example (idea)

In Angular, the common pattern is:

1. Have a `<canvas #chartRef></canvas>` in the template.
2. Use `@ViewChild('chartRef')` in the component.
3. Create the chart in `ngAfterViewInit()`.
4. Update data and call `chart.update()` when needed.
