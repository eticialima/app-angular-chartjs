import { BreakpointObserver } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { map } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTreeModule } from '@angular/material/tree';

type MenuNode = {
  label: string;
  icon: string;
  route?: string;
  expanded?: boolean;
  disabled?: boolean;
  children?: MenuNode[];
};

@Component({
  selector: 'app-layout-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatSidenavModule,
    MatToolbarModule,
    MatTreeModule
  ],
  templateUrl: './layout-shell.component.html',
  styleUrl: './layout-shell.component.scss'
})
export class LayoutShellComponent {
  private readonly breakpointObserver = inject(BreakpointObserver);

  protected readonly menuNodes: MenuNode[] = [
    {
      label: 'Painel principal',
      icon: 'space_dashboard',
      expanded: true,
      children: [
        {
          label: 'Dashboard',
          icon: 'bar_chart',
          route: '/dashboard'
        }
      ]
    },
    {
      label: 'Exploracao',
      icon: 'account_tree',
      expanded: true,
      children: [
        {
          label: 'Performance',
          icon: 'monitoring',
          route: '/teste'
        },
        {
          label: 'Indicadores',
          icon: 'insights',
          route: '/teste2'
        }
      ]
    }
  ];
  protected readonly sidebarOpened = signal(true);
  protected readonly isMobile = toSignal(
    this.breakpointObserver
      .observe('(max-width: 840px)')
      .pipe(map((state) => state.matches)),
    { initialValue: false }
  );
  protected readonly childrenAccessor = (node: MenuNode): MenuNode[] =>
    node.children ?? [];

  constructor() {
    effect(() => {
      this.sidebarOpened.set(!this.isMobile());
    });
  }

  protected toggleSidebar(): void {
    this.sidebarOpened.update((opened) => !opened);
  }

  protected hasChild = (_: number, node: MenuNode): boolean =>
    !!node.children?.length;

  protected toggleNode(node: MenuNode): void {
    node.expanded = !node.expanded;
  }

  protected closeSidebarOnMobile(): void {
    if (this.isMobile()) {
      this.sidebarOpened.set(false);
    }
  }
}
