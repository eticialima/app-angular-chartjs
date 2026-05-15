import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  Chart,
  ChartConfiguration,
  ChartType,
  registerables
} from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements AfterViewInit {
  @ViewChild('salesChart')
  private readonly salesChartRef?: ElementRef<HTMLCanvasElement>;

  private chart?: Chart;

  ngAfterViewInit(): void {
    this.createChart();
  }

  protected randomizeData(): void {
    if (!this.chart) {
      return;
    }

    this.chart.data.datasets[0].data = this.generateValues();
    this.chart.update();
  }

  private createChart(): void {
    const canvas = this.salesChartRef?.nativeElement;

    if (!canvas) {
      return;
    }

    const config: ChartConfiguration = {
      type: 'bar' as ChartType,
      data: {
        labels: ['Janeiro', 'Fevereiro', 'Marco', 'Abril', 'Maio', 'Junho'],
        datasets: [
          {
            label: 'Vendas',
            data: this.generateValues(),
            backgroundColor: [
              '#0f766e',
              '#14b8a6',
              '#0ea5e9',
              '#f59e0b',
              '#ef4444',
              '#8b5cf6'
            ],
            borderRadius: 10,
            borderSkipped: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'bottom'
          },
          title: {
            display: true,
            text: 'Vendas por mes'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 10
            }
          }
        }
      }
    };

    this.chart = new Chart(canvas, config);
  }

  private generateValues(): number[] {
    return Array.from({ length: 6 }, () => Math.floor(Math.random() * 90) + 10);
  }
}
