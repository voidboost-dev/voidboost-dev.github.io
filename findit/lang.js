(function () {
    var supported = ['en', 'uk', 'ru', 'de', 'pl', 'es', 'pt', 'fr', 'it', 'tr'];
    var root = document.documentElement;
    root.classList.add('js');

    function fromHash() {
        var code = location.hash.replace('#', '');
        return supported.indexOf(code) >= 0 ? code : null;
    }

    function pick() {
        var hashed = fromHash();
        if (hashed) return hashed;
        var langs = navigator.languages || [navigator.language || 'en'];
        for (var i = 0; i < langs.length; i++) {
            var code = String(langs[i]).slice(0, 2).toLowerCase();
            if (supported.indexOf(code) >= 0) return code;
        }
        return 'en';
    }

    function show(lang) {
        root.lang = lang;
        var active = null;
        document.querySelectorAll('[data-lang]').forEach(function (el) {
            var on = el.getAttribute('data-lang') === lang;
            el.classList.toggle('active', on);
            if (on && !active) active = el;
        });
        document.querySelectorAll('select.langs').forEach(function (s) {
            s.value = lang;
        });
        if (active && active.hasAttribute('data-title')) {
            var title = active.getAttribute('data-title');
            document.title = title;
            document.querySelectorAll('[data-app-name]').forEach(function (el) {
                el.textContent = title.split(' — ').pop();
            });
        }
        // Keep the chosen language when moving between pages of the site
        document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
            a.hash = lang;
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('select.langs').forEach(function (s) {
            s.addEventListener('change', function () {
                history.replaceState(null, '', '#' + s.value);
                show(s.value);
            });
        });
        window.addEventListener('hashchange', function () {
            var hashed = fromHash();
            if (hashed) show(hashed);
        });
        show(pick());
    });
})();
