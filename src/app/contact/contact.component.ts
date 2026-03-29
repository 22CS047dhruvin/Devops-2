import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="contact-wrapper">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>

      <section class="contact-inner">
        <div class="contact-left">
          <div class="label animate-fade-up delay-1">Contact</div>
          <h1 class="animate-fade-up delay-2">Let's build something <span class="gradient-text">remarkable</span></h1>
          <p class="sub animate-fade-up delay-3">
            Tell us about your vision. We'll tell you how to make it extraordinary.
          </p>
          <div class="contact-meta animate-fade-up delay-4">
            <div class="meta-item">
              <div class="meta-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </div>
              <span>hello&#64;nova.studio</span>
            </div>
            <div class="meta-item">
              <div class="meta-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </div>
              <span>Response within 24hrs</span>
            </div>
          </div>
        </div>

        <div class="contact-form-wrap glass-card animate-fade-up delay-3">
          <form (ngSubmit)="onSubmit()" #f="ngForm">
            <div class="form-row">
              <div class="form-group">
                <label>Name</label>
                <input type="text" name="name" [(ngModel)]="form.name" placeholder="Your name" required/>
              </div>
              <div class="form-group">
                <label>Email</label>
                <input type="email" name="email" [(ngModel)]="form.email" placeholder="you&#64;company.com" required/>
              </div>
            </div>
            <div class="form-group">
              <label>Subject</label>
              <input type="text" name="subject" [(ngModel)]="form.subject" placeholder="Project brief"/>
            </div>
            <div class="form-group">
              <label>Message</label>
              <textarea name="message" [(ngModel)]="form.message" rows="5" placeholder="Tell us about your project..."></textarea>
            </div>
            <button type="submit" class="submit-btn" [class.sent]="sent">
              <span *ngIf="!sent">Send message</span>
              <span *ngIf="sent">✓ Message sent!</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .contact-wrapper { position: relative; min-height: 100vh; overflow: hidden; }

    .orb {
      position: fixed; border-radius: 50%;
      filter: blur(120px); pointer-events: none; z-index: 0;
    }
    .orb-1 {
      width: 500px; height: 500px;
      background: radial-gradient(circle, rgba(155,92,255,0.12) 0%, transparent 70%);
      top: 20%; left: -100px;
    }
    .orb-2 {
      width: 400px; height: 400px;
      background: radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%);
      bottom: 10%; right: -100px;
    }

    .contact-inner {
      position: relative; z-index: 1;
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 80px; align-items: center;
      padding: 140px 80px 80px;
      max-width: 1400px; margin: 0 auto;
      min-height: 100vh;
    }

    .label {
      font-size: 11px; font-weight: 600;
      letter-spacing: 3px; text-transform: uppercase;
      color: var(--accent-violet); margin-bottom: 24px;
    }

    h1 {
      font-size: clamp(40px, 5vw, 64px);
      font-weight: 800; letter-spacing: -2px;
      line-height: 1.0; margin-bottom: 24px;
    }

    .sub {
      font-size: 16px; line-height: 1.7;
      color: var(--text-secondary); margin-bottom: 48px;
    }

    .contact-meta { display: flex; flex-direction: column; gap: 16px; }

    .meta-item {
      display: flex; align-items: center; gap: 12px;
      font-size: 14px; color: var(--text-secondary);
    }

    .meta-icon {
      width: 36px; height: 36px;
      display: flex; align-items: center; justify-content: center;
      background: var(--bg-glass);
      border: 1px solid var(--border-glass);
      border-radius: 10px; color: var(--accent-cyan);
      flex-shrink: 0;
    }

    .contact-form-wrap { padding: 40px; }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

    .form-group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; }

    label {
      font-size: 12px; font-weight: 600;
      letter-spacing: 1px; text-transform: uppercase;
      color: var(--text-muted);
    }

    input, textarea {
      width: 100%;
      padding: 14px 16px;
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--border-subtle);
      border-radius: 12px;
      color: var(--text-primary);
      font-family: var(--font-display);
      font-size: 14px;
      outline: none;
      transition: all 0.3s ease;
      resize: vertical;
    }

    input::placeholder, textarea::placeholder { color: var(--text-muted); }

    input:focus, textarea:focus {
      border-color: rgba(0,229,255,0.3);
      background: rgba(0,229,255,0.04);
      box-shadow: 0 0 0 3px rgba(0,229,255,0.08);
    }

    .submit-btn {
      width: 100%; padding: 16px;
      background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet));
      border: none; border-radius: 12px;
      color: var(--bg-void); font-family: var(--font-display);
      font-size: 15px; font-weight: 700;
      cursor: pointer; transition: all 0.3s ease;
      box-shadow: 0 0 32px rgba(0,229,255,0.2);
    }

    .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 40px rgba(0,229,255,0.35); }
    .submit-btn.sent { background: linear-gradient(135deg, #28c840, #1a9c30); }

    @media (max-width: 900px) {
      .contact-inner { grid-template-columns: 1fr; padding: 120px 24px 60px; }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class ContactComponent {
  sent = false;
  form = { name: '', email: '', subject: '', message: '' };

  onSubmit() {
    this.sent = true;
    setTimeout(() => {
      this.sent = false;
      this.form = { name: '', email: '', subject: '', message: '' };
    }, 3000);
  }
}
