import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="about-wrapper">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>

      <section class="about-hero">
        <div class="label animate-fade-up delay-1">About us</div>
        <h1 class="animate-fade-up delay-2">We are <span class="gradient-text">NOVA</span></h1>
        <p class="sub animate-fade-up delay-3">
          A collective of designers and engineers obsessed with pushing digital boundaries.
          We believe every pixel matters and every millisecond counts.
        </p>
      </section>

      <section class="values">
        <div class="values-grid">
          <div class="value-card glass-card animate-fade-up delay-1">
            <div class="value-num">01</div>
            <h3>Craft first</h3>
            <p>We sweat the details others overlook. Pixel-perfect interfaces are the baseline, not the goal.</p>
          </div>
          <div class="value-card glass-card animate-fade-up delay-2">
            <div class="value-num">02</div>
            <h3>Speed always</h3>
            <p>Performance is a feature. Every build is optimised for sub-second load times.</p>
          </div>
          <div class="value-card glass-card animate-fade-up delay-3">
            <div class="value-num">03</div>
            <h3>Ship boldly</h3>
            <p>Automated pipelines from commit to production. Zero compromise on reliability.</p>
          </div>
        </div>
      </section>

      <section class="tech-stack">
        <h2 class="animate-fade-up delay-1">Our stack</h2>
        <div class="stack-grid">
          <div class="tech-pill" *ngFor="let t of techStack">{{ t }}</div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .about-wrapper {
      position: relative;
      min-height: 100vh;
      overflow: hidden;
    }

    .orb {
      position: fixed; border-radius: 50%;
      filter: blur(120px); pointer-events: none; z-index: 0;
    }
    .orb-1 {
      width: 500px; height: 500px;
      background: radial-gradient(circle, rgba(155,92,255,0.12) 0%, transparent 70%);
      top: 10%; right: -100px;
    }
    .orb-2 {
      width: 400px; height: 400px;
      background: radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%);
      bottom: 20%; left: -100px;
    }

    .about-hero {
      position: relative; z-index: 1;
      padding: 160px 80px 80px;
      max-width: 1000px;
      margin: 0 auto;
      text-align: center;
    }

    .label {
      font-size: 11px; font-weight: 600;
      letter-spacing: 3px; text-transform: uppercase;
      color: var(--accent-violet);
      margin-bottom: 24px;
    }

    h1 {
      font-size: clamp(52px, 7vw, 88px);
      font-weight: 800; letter-spacing: -3px;
      line-height: 0.95; margin-bottom: 32px;
    }

    .sub {
      font-size: 18px; line-height: 1.7;
      color: var(--text-secondary); max-width: 600px;
      margin: 0 auto;
    }

    .values {
      position: relative; z-index: 1;
      padding: 0 80px 80px;
      max-width: 1400px; margin: 0 auto;
    }

    .values-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .value-card {
      padding: 40px 32px;
    }

    .value-num {
      font-family: var(--font-mono);
      font-size: 12px; color: var(--accent-cyan);
      letter-spacing: 2px; margin-bottom: 20px;
    }

    .value-card h3 {
      font-size: 22px; font-weight: 700; margin-bottom: 12px;
    }

    .value-card p {
      font-size: 15px; line-height: 1.7;
      color: var(--text-secondary);
    }

    .tech-stack {
      position: relative; z-index: 1;
      padding: 0 80px 120px;
      max-width: 1400px; margin: 0 auto;
    }

    h2 {
      font-size: 36px; font-weight: 700;
      letter-spacing: -1px; margin-bottom: 32px;
    }

    .stack-grid {
      display: flex; flex-wrap: wrap; gap: 12px;
    }

    .tech-pill {
      padding: 10px 20px;
      border: 1px solid var(--border-glass);
      border-radius: 100px;
      font-size: 13px; font-weight: 500;
      color: var(--text-secondary);
      background: var(--bg-glass);
      transition: all 0.3s ease;
    }

    .tech-pill:hover {
      color: var(--accent-cyan);
      border-color: rgba(0,229,255,0.3);
      background: rgba(0,229,255,0.06);
    }

    @media (max-width: 768px) {
      .about-hero, .values, .tech-stack { padding-left: 24px; padding-right: 24px; }
      .values-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class AboutComponent {
  techStack = [
    'Angular 17', 'TypeScript', 'RxJS', 'SCSS',
    'Node.js', 'Jenkins', 'Nexus', 'IIS 2016',
    'Docker', 'Azure DevOps', '.NET', 'SQL Server',
    'REST APIs', 'GraphQL', 'Git', 'PowerShell'
  ];
}
