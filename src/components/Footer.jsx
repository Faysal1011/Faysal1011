import React from 'react';
import { SITE_INFO } from '../data/personalContent';
import { AlpanaBorderStrip, FyodorMidoriCameo } from './Botanicals';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="alpana-trim-bar">
        <AlpanaBorderStrip />
      </div>
      <div className="footer-inner">
        <p className="colophon-note">
          {SITE_INFO.title} · For {SITE_INFO.recipientName} · {SITE_INFO.dateRange}
        </p>
        <div className="footer-colophon-mark" aria-hidden="true">
          <FyodorMidoriCameo size={38} />
          <span className="footer-hand-note">Fyodor &amp; Midori</span>
        </div>
      </div>
    </footer>
  );
}
