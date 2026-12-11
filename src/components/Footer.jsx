import React from 'react';
import { FyodorMidoriCameo } from './Botanicals';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="colophon-note">
          THE THINGS WE KEPT · Made by Faysal for Maliha · Dec 11, 2025 — Dec 11, 2026
        </p>
        <div className="footer-specimen-peek" aria-hidden="true">
          <FyodorMidoriCameo size={34} />
          <span>Fyodor &amp; Midori are keeping watch on the margins.</span>
        </div>
      </div>
    </footer>
  );
}
