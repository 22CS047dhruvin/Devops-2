import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  accent: string;
  year: string;
}

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="work-wrapper">
      <div class="orb orb-1"></div>

      <section class="work-hero">
        <div class="label animate-fade-up delay-1">Selected work</div>
        <h1 class="animate-fade-up delay-2">Projects that <span class="gradient-text">define us</span></h1>
      </section>

      <section class="projects">
        <div class="projects-grid">
          <div class="project-card glass-card animate-fade-up"
               *ngFor="let p of projects; let i = index"
               [style.animation-delay]="(i * 0.1 + 0.2) + 's'"
               [style.--accent]="p.accent">
            <div class="project-header">
              <div class="project-num font-mono">{{ ('0' + p.id).slice(-2) }}</div>
              <div class="project-year font-mono">{{ p.year }}</div>
            </div>
            <div class="project-body">
              <div class="project-cat">{{ p.category }}</div>
              <h3>{{ p.title }}</h3>
              <p>{{ p.description }}</p>
            </div>
            <div class="project-footer">
              <div class="tags">
                <span class="tag" *ngFor="let tag of p.tags">{{ tag }}</span>
              </div>
              <div class="project-arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .work-wrapper { position: relative; min-height: 100vh; overflow: hidden; }

    .orb {
      position: fixed; border-radius: 50%;
      filter: blur(120px); pointer-events: none; z-index: 0;
    }
    .orb-1 {
      width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%);
      top: 0; left: 50%; transform: translateX(-50%);
    }

    .work-hero {
      position: relative; z-index: 1;
      padding: 160px 80px 60px;
      max-width: 1400px; margin: 0 auto;
    }

    .label {
      font-size: 11px; font-weight: 600;
      letter-spacing: 3px; text-transform: uppercase;
      color: var(--accent-cyan); margin-bottom: 24px;
    }

    h1 {
      font-size: clamp(48px, 6vw, 80px);
      font-weight: 800; letter-spacing: -3px; line-height: 0.95;
    }

    .projects {
      position: relative; z-index: 1;
      padding: 0 80px 120px;
      max-width: 1400px; margin: 0 auto;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }

    .project-card {
      padding: 36px;
      cursor: pointer;
      --accent: var(--accent-cyan);
    }

    .project-card:hover .project-arrow {
      color: var(--accent);
      transform: translateX(4px);
    }

    .project-header {
      display: flex; justify-content: space-between;
      align-items: center; margin-bottom: 32px;
    }

    .project-num {
      font-size: 11px; letter-spacing: 2px;
      color: var(--accent); opacity: 0.8;
    }

    .project-year {
      font-size: 11px; letter-spacing: 1px;
      color: var(--text-muted);
    }

    .project-cat {
      font-size: 11px; font-weight: 600;
      letter-spacing: 2px; text-transform: uppercase;
      color: var(--text-muted); margin-bottom: 12px;
    }

    .project-card h3 {
      font-size: 26px; font-weight: 700;
      letter-spacing: -0.5px; margin-bottom: 12px;
      line-height: 1.2;
    }

    .project-card p {
      font-size: 14px; line-height: 1.7;
      color: var(--text-secondary); margin-bottom: 32px;
    }

    .project-footer {
      display: flex; justify-content: space-between;
      align-items: flex-end;
    }

    .tags { display: flex; flex-wrap: wrap; gap: 8px; }

    .tag {
      font-size: 11px; font-weight: 500;
      padding: 4px 12px;
      border: 1px solid var(--border-subtle);
      border-radius: 100px;
      color: var(--text-muted);
    }

    .project-arrow {
      color: var(--text-muted);
      transition: all 0.3s ease;
      flex-shrink: 0;
    }

    .font-mono { font-family: var(--font-mono); }

    @media (max-width: 900px) {
      .work-hero, .projects { padding-left: 24px; padding-right: 24px; }
      .projects-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class WorkComponent {
  projects: Project[] = [
    {
      id: 1, year: '2024',
      title: 'Apex Trading Platform',
      category: 'Fintech · Web App',
      description: 'Real-time trading dashboard with sub-100ms data streaming, advanced charting, and algorithmic portfolio management for institutional clients.',
      tags: ['Angular', 'WebSockets', 'D3.js', 'IIS'],
      accent: '#00e5ff'
    },
    {
      id: 2, year: '2024',
      title: 'Luminary Design System',
      category: 'Design · Component Library',
      description: 'Enterprise-grade component library with 200+ components, full accessibility compliance, and automated Storybook documentation.',
      tags: ['Angular', 'SCSS', 'Storybook', 'WCAG'],
      accent: '#9b5cff'
    },
    {
      id: 3, year: '2023',
      title: 'OmniHealth Portal',
      category: 'Healthcare · SaaS',
      description: 'Patient management platform serving 50k+ monthly users. HIPAA-compliant with encrypted data pipelines and real-time appointment scheduling.',
      tags: ['Angular', 'Jenkins', 'Nexus', '.NET'],
      accent: '#b5ff5a'
    },
    {
      id: 4, year: '2023',
      title: 'SkyFleet Logistics',
      category: 'Logistics · Dashboard',
      description: 'Fleet tracking and route optimisation for 2,000+ vehicles. Live map integration with predictive delivery windows and driver analytics.',
      tags: ['Angular', 'Maps API', 'SignalR', 'Azure'],
      accent: '#ff6b5b'
    }
  ];
}
