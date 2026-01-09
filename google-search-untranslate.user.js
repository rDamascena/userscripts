// ==UserScript==
// @name         Google Search Untranslate
// @namespace    https://david-trapp.com/
// @version      2023-12-14
// @description  Automatically shows non-translated Google Search results.
// @author       David Trapp
// @match        *://*.google.com/search*
// @match        *://*.google.*/*/search*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=google.com
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    function untranslate() {
        [...document.querySelectorAll('svg[viewBox="0 0 24 24"]')]
        .reverse()
            .map(x => x.closest('[data-ved]')?.querySelector('[jsaction]'))
            .filter(x => x?.innerText.includes('Ver original (English)') && !x?.classList.contains('untranslated') && x?.closest('[jscontroller]'))
            .forEach(x => {
                x.closest('[jscontroller]').style.display = 'none'; // Prevent scroll on .focus() and get rid of the translation box entirely
                x.classList.add('untranslated');
                x.click();
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            untranslate();
        });
    } else {
        untranslate();
    }

    const observer = new MutationObserver(() => {
        untranslate();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
