import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav [class.scrolled]="scrolled()">
      <div class="nav-inner">
        <a routerLink="/" class="logo">
          <span class="logo-mark">N</span>
          <span class="logo-text">OVA</span>
        </a>
        <ul class="nav-links">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a></li>
          <li><a routerLink="/about" routerLinkActive="active">About</a></li>
          <li><a routerLink="/work" routerLinkActive="active">Work</a></li>
          <li><a routerLink="/contact" routerLinkActive="active">Contact</a></li>
        </ul>
        <a routerLink="/contact" class="nav-cta">Get in touch</a>
      </div>
    </nav>
  `,
  styles: [`
    nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: 28px 48px;
      transition: all 0.4s ease;
    }

    nav.scrolled {
      padding: 16px 48px;
      background: rgba(3,2,10,0.85);
      backdrop-filter: blur(24px);
      border-bottom: 1px solid var(--border-subtle);
    }

    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1400px;
      margin: 0 auto;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.5px;
    }

    .logo-mark {
      background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-size: 28px;
    }

    .logo-text {
      color: var(--text-primary);
      letter-spacing: 6px;
      font-size: 14px;
      margin-top: 2px;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 48px;
      list-style: none;
    }

    .nav-links a {
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: var(--text-secondary);
      transition: color 0.3s ease;
      position: relative;
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 1px;
      background: var(--accent-cyan);
      transition: width 0.3s ease;
    }

    .nav-links a:hover,
    .nav-links a.active {
      color: var(--text-primary);
    }

    .nav-links a:hover::after,
    .nav-links a.active::after {
      width: 100%;
    }

    .nav-cta {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      padding: 10px 24px;
      border: 1px solid var(--border-glass);
      border-radius: 100px;
      color: var(--accent-cyan);
      background: rgba(0,229,255,0.06);
      transition: all 0.3s ease;
    }

    .nav-cta:hover {
      background: rgba(0,229,255,0.14);
      border-color: var(--accent-cyan);
      box-shadow: 0 0 24px rgba(0,229,255,0.2);
    }

    @media (max-width: 768px) {
      nav { padding: 20px 24px; }
      .nav-links { gap: 24px; }
      .nav-cta { display: none; }
    }
  `]
})
export class NavComponent {
  scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 40);
  }
}
