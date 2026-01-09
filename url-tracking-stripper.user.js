// ==UserScript==
// @name         URL Tracking Stripper
// @namespace    http://tampermonkey.net/
// @version      2026-01-05
// @description  Removes tracking parameters from URLs while browsing.
// @author       dyslexic
// @match        *://*/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    function cleanUrl() {
        const currentUrl = new URL(window.location.href);
        const stripParams = [
            'aclid',
            'anid',
            'ctx_agid',
            'ctx_at',
            'ctx_brand',
            'ctx_cvs',
            'ctx_shelf',
            'dclid',
            'fbclid',
            'g',
            'gclid',
            'ig_mid',
            'ig_rid',
            'igsh',
            'igshid',
            'ref_',
            'ref_campaign',
            'ref_source',
            'share_id',
            'srcid',
            'srsltid',
            'twclid',
            'utm_campaign',
            'utm_content',
            'utm_id',
            'utm_medium',
            'utm_name',
            'utm_source',
            'utm_term',
            'yclid',
            'ysclid'
        ];

        let replaceUrl = false;
        stripParams.forEach((param) => {
            if (currentUrl.searchParams.has(param)) {
                currentUrl.searchParams.delete(param);
                replaceUrl = true;
            }
        });

        if (replaceUrl) {
            if (window.location.search !== currentUrl.search) {
                window.history.replaceState(null, '', currentUrl.toString());
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            cleanUrl();
        });
    } else {
        cleanUrl();
    }

    const observer = new MutationObserver(() => {
        cleanUrl();
    });

    observer.observe(document, {
        childList: true,
        subtree: true
    });
}());
