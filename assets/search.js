const q = document.getElementById('query');
const c = document.getElementById('category');
const rows = [...document.querySelectorAll('article[data-category]')];
const params = new URLSearchParams(location.search);

function normalize(text) {
    return String(text || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[’‘]/g, "'")
        .replace(/[–—-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

q.value = params.get('q') || '';
c.value = params.get('category') || '';

function filter() {

    let n = 0;

    const words = normalize(q.value)
        .split(/\s+/)
        .filter(Boolean);

    for (const r of rows) {

        const hay = normalize([
            r.textContent,
            r.dataset.search,
            r.dataset.category,
            r.dataset.tags
        ].join(' '));

        const categoryMatch =
            !c.value || r.dataset.category === c.value;

        const keywordMatch =
            words.every(word => hay.includes(word));

        const show = categoryMatch && keywordMatch;

        r.hidden = !show;

        if (show) n++;
    }

    document.getElementById('count').textContent =
        rows.length === 0
            ? 'Our article library is in preparation.'
            : n === 0
                ? 'No matching articles. Try another keyword or category.'
                : n + ' article' + (n === 1 ? '' : 's');

    const updatedParams = new URLSearchParams();

    if (q.value.trim()) {
        updatedParams.set('q', q.value.trim());
    }

    if (c.value) {
        updatedParams.set('category', c.value);
    }

    const queryString = updatedParams.toString();

    history.replaceState(
        null,
        '',
        location.pathname + (queryString ? '?' + queryString : '')
    );
}

document.getElementById('filters')
    .addEventListener('submit', function (e) {
        e.preventDefault();
        filter();
    });

q.addEventListener('input', filter);

c.addEventListener('change', filter);

document.getElementById('reset')
    .addEventListener('click', function () {
        q.value = '';
        c.value = '';
        filter();
    });

filter();
