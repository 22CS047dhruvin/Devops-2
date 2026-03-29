import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-wrapper">

      <!-- Orb Background -->
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>

      <!-- Hero -->
      <section class="hero">
        <div class="hero-content">
          <div class="badge animate-fade-up delay-1">
            <span class="badge-dot"></span>
            Available for projects · 2025
          </div>

          <h1 class="animate-fade-up delay-2">
            <span class="line-1">Crafting</span>
            <span class="line-2 gradient-text">digital</span>
            <span class="line-3">experiences</span>
          </h1>

          <p class="hero-sub animate-fade-up delay-3">
            We build high-performance digital products that sit at the intersection of
            bold design and precise engineering.
          </p>

          <div class="hero-actions animate-fade-up delay-4">
            <a routerLink="/work" class="btn-primary">
              <span>View our work</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <a routerLink="/about" class="btn-ghost">About us</a>
          </div>

          <div class="hero-stats animate-fade-up delay-5">
            <div class="stat">
              <span class="stat-number">120+</span>
              <span class="stat-label">Projects delivered</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-number">8yr</span>
              <span class="stat-label">Experience</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-number">98%</span>
              <span class="stat-label">Client satisfaction</span>
            </div>
          </div>
        </div>

        <div class="hero-visual animate-fade-up delay-3">
          <div class="visual-card glass-card">
            <div class="card-header">
              <div class="dots">
                <span class="dot red"></span>
                <span class="dot yellow"></span>
                <span class="dot green"></span>
              </div>
              <span class="card-title font-mono">nova.app</span>
            </div>
            <div class="code-block">
              <div class="code-line">
                <span class="token-keyword">const</span>
                <span class="token-var"> vision</span>
                <span class="token-op"> =</span>
                <span class="token-string"> "extraordinary"</span><span class="token-punct">;</span>
              </div>
              <div class="code-line">
                <span class="token-keyword">const</span>
                <span class="token-var"> execution</span>
                <span class="token-op"> =</span>
                <span class="token-string"> "flawless"</span><span class="token-punct">;</span>
              </div>
              <div class="code-line">&nbsp;</div>
              <div class="code-line">
                <span class="token-fn">build</span>
                <span class="token-punct">(</span>
                <span class="token-var">vision</span>
                <span class="token-punct">,</span>
                <span class="token-var"> execution</span>
                <span class="token-punct">)</span>
              </div>
              <div class="code-line indent">
                <span class="token-punct">.</span>
                <span class="token-fn">then</span>
                <span class="token-punct">(</span>
                <span class="token-var">result</span>
                <span class="token-punct"> => </span>
                <span class="token-string">&#x60;NOVA&#x60;</span>
                <span class="token-punct">)</span>
              </div>
              <div class="code-line">
                <span class="cursor-blink">|</span>
              </div>
            </div>
            <div class="mini-stats">
              <div class="mini-stat">
                <span class="mini-label">Performance</span>
                <div class="bar-wrap"><div class="bar" style="width:96%"></div></div>
                <span class="mini-val">96</span>
              </div>
              <div class="mini-stat">
                <span class="mini-label">Accessibility</span>
                <div class="bar-wrap"><div class="bar green-bar" style="width:100%"></div></div>
                <span class="mini-val">100</span>
              </div>
              <div class="mini-stat">
                <span class="mini-label">Best Practices</span>
                <div class="bar-wrap"><div class="bar violet-bar" style="width:92%"></div></div>
                <span class="mini-val">92</span>
              </div>
            </div>
          </div>

          <!-- Floating badges -->
          <div class="float-badge badge-angular">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent-coral)"><path d="M12 2L2 7l1.5 12.5L12 22l8.5-2.5L22 7z"/></svg>
            Angular 17
          </div>
          <div class="float-badge badge-speed">
            <span>⚡</span> 0.8s load
          </div>
          <div class="float-badge badge-iis">
            <span>🖥️</span> IIS Ready
          </div>
        </div>
      </section>

      <!-- Services strip -->
      <section class="services-strip">
        <div class="strip-inner">
          <div class="service-item animate-fade-up delay-1">
            <div class="service-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/>
                <path d="M8 21h8M12 17v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </div>
            <h3>Web Design</h3>
            <p>Interfaces that captivate and convert</p>
          </div>
          <div class="service-item animate-fade-up delay-2">
            <div class="service-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3>Development</h3>
            <p>Clean code, blazing performance</p>
          </div>
          <div class="service-item animate-fade-up delay-3">
            <div class="service-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"/>
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </div>
            <h3>Strategy</h3>
            <p>Digital roadmaps that drive growth</p>
          </div>
          <div class="service-item animate-fade-up delay-4">
            <div class="service-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3>Deployment</h3>
            <p>CI/CD pipelines &amp; IIS hosting</p>
          </div>
        </div>
      </section>

    </div>
  `,
  styles: [`
    .home-wrapper {
      position: relative;
      min-height: 100vh;
      overflow: hidden;
    }

    /* Orbs */
    .orb {
      position: fixed;
      border-radius: 50%;
      filter: blur(100px);
      pointer-events: none;
      z-index: 0;
    }
    .orb-1 {
      width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%);
      top: -200px; left: -200px;
      animation: float 12s ease-in-out infinite;
    }
    .orb-2 {
      width: 500px; height: 500px;
      background: radial-gradient(circle, rgba(155,92,255,0.1) 0%, transparent 70%);
      top: 40%; right: -150px;
      animation: float 16s ease-in-out infinite 2s;
    }
    .orb-3 {
      width: 400px; height: 400px;
      background: radial-gradient(circle, rgba(255,107,91,0.08) 0%, transparent 70%);
      bottom: 10%; left: 20%;
      animation: float 14s ease-in-out infinite 4s;
    }

    /* Hero */
    .hero {
      position: relative;
      z-index: 1;
      min-height: 100vh;
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: 80px;
      padding: 140px 80px 80px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--accent-cyan);
      padding: 8px 16px;
      border: 1px solid rgba(0,229,255,0.2);
      border-radius: 100px;
      background: rgba(0,229,255,0.06);
      margin-bottom: 32px;
    }

    .badge-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--accent-cyan);
      animation: pulse-glow 2s ease-in-out infinite;
    }

    h1 {
      font-size: clamp(56px, 7vw, 96px);
      font-weight: 800;
      line-height: 0.95;
      letter-spacing: -3px;
      margin-bottom: 28px;
    }

    h1 .line-1, h1 .line-3 { display: block; }
    h1 .line-2 {
      display: block;
      font-style: italic;
    }

    .hero-sub {
      font-size: 17px;
      line-height: 1.7;
      color: var(--text-secondary);
      max-width: 460px;
      margin-bottom: 48px;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 64px;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 16px 32px;
      background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet));
      border-radius: 100px;
      color: var(--bg-void);
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.5px;
      transition: all 0.3s ease;
      box-shadow: 0 0 32px rgba(0,229,255,0.25);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 48px rgba(0,229,255,0.4);
    }

    .btn-ghost {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-secondary);
      letter-spacing: 0.5px;
      transition: color 0.3s;
    }
    .btn-ghost:hover { color: var(--text-primary); }

    .hero-stats {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .stat-number {
      display: block;
      font-size: 32px;
      font-weight: 800;
      background: linear-gradient(135deg, #fff, rgba(255,255,255,0.7));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      font-size: 11px;
      letter-spacing: 1px;
      color: var(--text-muted);
      text-transform: uppercase;
    }

    .stat-divider {
      width: 1px;
      height: 40px;
      background: var(--border-subtle);
    }

    /* Hero Visual Card */
    .hero-visual {
      position: relative;
    }

    .visual-card {
      padding: 24px;
      position: relative;
    }

    .card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
    }

    .dots { display: flex; gap: 6px; }
    .dot {
      width: 10px; height: 10px;
      border-radius: 50%;
    }
    .dot.red { background: #ff5f57; }
    .dot.yellow { background: #febc2e; }
    .dot.green { background: #28c840; }

    .card-title {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--text-muted);
    }

    .code-block {
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 2;
      margin-bottom: 24px;
      border-bottom: 1px solid var(--border-subtle);
      padding-bottom: 20px;
    }

    .code-line { display: flex; }
    .code-line.indent { padding-left: 16px; }

    .token-keyword { color: var(--accent-violet); }
    .token-var { color: var(--text-primary); }
    .token-op { color: var(--text-secondary); }
    .token-string { color: var(--accent-lime); }
    .token-fn { color: var(--accent-cyan); }
    .token-punct { color: var(--text-muted); }

    .cursor-blink {
      color: var(--accent-cyan);
      animation: pulse-glow 1s ease-in-out infinite;
    }

    .mini-stats { display: flex; flex-direction: column; gap: 10px; }

    .mini-stat {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 11px;
    }

    .mini-label {
      font-family: var(--font-mono);
      color: var(--text-muted);
      width: 100px;
      flex-shrink: 0;
    }

    .bar-wrap {
      flex: 1;
      height: 4px;
      background: rgba(255,255,255,0.07);
      border-radius: 2px;
      overflow: hidden;
    }

    .bar {
      height: 100%;
      background: linear-gradient(90deg, var(--accent-cyan), rgba(0,229,255,0.4));
      border-radius: 2px;
      transition: width 1.5s cubic-bezier(0.22,1,0.36,1);
    }

    .bar.green-bar {
      background: linear-gradient(90deg, var(--accent-lime), rgba(181,255,90,0.4));
    }

    .bar.violet-bar {
      background: linear-gradient(90deg, var(--accent-violet), rgba(155,92,255,0.4));
    }

    .mini-val {
      font-family: var(--font-mono);
      color: var(--text-secondary);
      font-size: 11px;
      width: 24px;
      text-align: right;
    }

    /* Floating badges */
    .float-badge {
      position: absolute;
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      padding: 8px 16px;
      background: rgba(3,2,10,0.8);
      border: 1px solid var(--border-glass);
      border-radius: 100px;
      backdrop-filter: blur(16px);
      color: var(--text-primary);
      animation: float 6s ease-in-out infinite;
    }

    .badge-angular { top: -20px; right: 20px; animation-delay: 0s; }
    .badge-speed { bottom: 60px; right: -20px; animation-delay: 2s; }
    .badge-iis { bottom: -20px; left: 20px; animation-delay: 1s; }

    /* Services strip */
    .services-strip {
      position: relative;
      z-index: 1;
      padding: 80px;
      border-top: 1px solid var(--border-subtle);
    }

    .strip-inner {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .service-item {
      padding: 32px 24px;
      border: 1px solid var(--border-subtle);
      border-radius: 16px;
      transition: all 0.3s ease;
    }

    .service-item:hover {
      background: var(--bg-glass);
      border-color: var(--border-glass);
      transform: translateY(-4px);
    }

    .service-icon {
      width: 48px; height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-glass);
      border-radius: 12px;
      color: var(--accent-cyan);
      margin-bottom: 20px;
    }

    .service-item h3 {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 8px;
    }

    .service-item p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    .font-mono { font-family: var(--font-mono); }

    @media (max-width: 1024px) {
      .hero { grid-template-columns: 1fr; padding: 120px 40px 60px; }
      .hero-visual { display: none; }
      .strip-inner { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 640px) {
      .hero { padding: 100px 24px 48px; }
      .services-strip { padding: 48px 24px; }
      .strip-inner { grid-template-columns: 1fr; }
      .hero-stats { flex-direction: column; align-items: flex-start; gap: 16px; }
      .stat-divider { display: none; }
    }
  `]
})
export class HomeComponent {}
