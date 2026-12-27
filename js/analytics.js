// js/analytics.js — Lightweight, cookie-free conversion hooks & Calendly launcher for dotSAT7
// To enable live traffic dashboards across all pages:
// - Cloudflare Web Analytics: paste your free beacon token into CLOUDFLARE_TOKEN below
// - Plausible / Umami / GA4: load their snippet once; window.dotsatTrack forwards events automatically.
(function () {
    const ANALYTICS_CONFIG = {
        CLOUDFLARE_TOKEN: '', // e.g. 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
        CALENDLY_BASE_URL: 'https://calendly.com/alexandre-geraldo-dotsat7/30min',
    };

    if (ANALYTICS_CONFIG.CLOUDFLARE_TOKEN) {
        const cf = document.createElement('script');
        cf.defer = true;
        cf.src = 'https://static.cloudflareinsights.com/beacon.min.js';
        cf.setAttribute('data-cf-beacon', JSON.stringify({ token: ANALYTICS_CONFIG.CLOUDFLARE_TOKEN }));
        document.head.appendChild(cf);
    }

    function track(eventName, props) {
        const payload = Object.assign({ page: window.location.pathname || '/' }, props || {});
        if (typeof window.plausible === 'function') {
            window.plausible(eventName, { props: payload });
        }
        if (window.umami && typeof window.umami.track === 'function') {
            window.umami.track(eventName, payload);
        }
        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, payload);
        }
        window.dispatchEvent(new CustomEvent('dotsat:track', { detail: { event: eventName, props: payload } }));
    }

    window.dotsatTrack = track;

    // Centralized Calendly popup with dotSAT7 dark theme + ad-blocker fallback
    window.openCalendly = function (sourceEl) {
        const label = sourceEl && sourceEl.textContent ? sourceEl.textContent.trim().slice(0, 60) : 'Calendly CTA';
        track('cta_calendly_click', { label: label });

        const themedUrl =
            ANALYTICS_CONFIG.CALENDLY_BASE_URL +
            '?hide_gdpr_banner=1&background_color=0b1120&text_color=f8fafc&primary_color=9333ea';

        if (window.Calendly && typeof window.Calendly.initPopupWidget === 'function') {
            window.Calendly.initPopupWidget({ url: themedUrl });
        } else {
            window.open(ANALYTICS_CONFIG.CALENDLY_BASE_URL, '_blank', 'noopener,noreferrer');
        }
        return false;
    };

    // Track confirmed bookings from Calendly's postMessage API
    window.addEventListener('message', (e) => {
        if (e.origin !== 'https://calendly.com') return;
        if (e.data && e.data.event === 'calendly.event_scheduled') {
            track('calendly_event_scheduled');
        }
    });

    document.addEventListener('click', (e) => {
        const target = e.target.closest('a, button');
        if (!target) return;

        const onclickAttr = target.getAttribute('onclick') || '';
        const href = target.getAttribute('href') || '';

        if (href.startsWith('mailto:')) {
            track('cta_email_click', { label: target.textContent.trim().slice(0, 60) });
        } else if (/(ai-erp-hub|ai-ticket-classifier|sales-forecast-dashboard|chatbot)\.html/.test(href)) {
            track('interactive_proof_open', { target: href });
        } else if (target.hasAttribute('data-lang')) {
            track('language_switch', { lang: target.getAttribute('data-lang') });
        } else if (onclickAttr.includes('runSimulation') || onclickAttr.includes('classifyTicket')) {
            track('interactive_proof_run', { action: onclickAttr.split('(')[0] });
        }
    }, { passive: true });

    // Track ROI calculator interaction once per page view
    let roiTracked = false;
    ['hours-input', 'rate-input'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', () => {
                if (!roiTracked) {
                    roiTracked = true;
                    track('roi_calculator_used');
                }
            }, { passive: true });
        }
    });
})();
