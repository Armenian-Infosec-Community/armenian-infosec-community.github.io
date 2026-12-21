(function () {
    const language = document.querySelector('.lang');
    const posts = ['who-we-are', 'how-we-started', 'purpose', 'values', 'lore'];

    function updateSection() {
        const url = new URL(location.href);
        const page = url.pathname.split('/').pop();
        const post = url.hash.match(/^#post-([1-5])$/);

        // The old homepage posts moved to About in both languages.
        if ((!page || page === 'index.html') && post) {
            url.pathname = new URL('about.html', url).pathname;
            url.hash = posts[Number(post[1]) - 1];
            location.replace(url.href);
            return;
        }

        if (page === 'projects.html' && /^#project-[12]$/.test(url.hash)) {
            url.hash = url.hash === '#project-1' ? 'ctf' : 'website';
            location.replace(url.href);
            return;
        }

        // Both translations share section IDs. Clear stale fragments too.
        language.hash = document.getElementById(url.hash.slice(1)) ? url.hash : '';
    }

    updateSection();
    window.addEventListener('hashchange', updateSection);
})();
