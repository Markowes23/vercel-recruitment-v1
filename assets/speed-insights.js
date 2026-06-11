// Speed Insights initialization for Vercel Speed Insights
// This file loads and initializes the Speed Insights tracking
(function() {
  'use strict';
  
  // Initialize the queue for Speed Insights
  window.si = window.si || function() {
    (window.siq = window.siq || []).push(arguments);
  };
  
  // Load the Speed Insights script from node_modules
  // When deployed on Vercel, this will be served from the CDN
  var script = document.createElement('script');
  script.type = 'module';
  script.async = true;
  
  // Import and initialize Speed Insights
  script.textContent = `
    import { injectSpeedInsights } from '/node_modules/@vercel/speed-insights/dist/index.mjs';
    
    // Initialize Speed Insights
    if (typeof injectSpeedInsights === 'function') {
      injectSpeedInsights({
        debug: false,
        sampleRate: 1
      });
    }
  `;
  
  // Append the script to the document head
  if (document.head) {
    document.head.appendChild(script);
  } else {
    // Fallback: wait for DOM ready
    document.addEventListener('DOMContentLoaded', function() {
      document.head.appendChild(script);
    });
  }
})();
