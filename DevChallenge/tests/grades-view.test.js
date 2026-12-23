const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

const appScript = readFileSync(join(__dirname, '../public/app.js'), 'utf8');

async function renderApp({ subjects = [], grades = [] } = {}) {
    const elements = {
        table: { innerHTML: '' },
        subjectSelect: { innerHTML: '' }
    };
    const responses = new Map([
        ['/subjects', subjects],
        ['/grades', grades]
    ]);

    await runInNewContext(appScript, {
        document: { getElementById: id => elements[id] },
        fetch: async url => {
            assert.ok(responses.has(url), `Unexpected request: ${url}`);
            return { json: async () => responses.get(url) };
        }
    });

    return elements;
}

function finalAverages(html) {
    const row = html.match(/<tr class="moyennes-values">([\s\S]*?)<\/tr>/);
    assert.ok(row, 'The final averages row should be rendered');
    return Array.from(row[1].matchAll(/<td>([\d.]+)<\/td>/g), match => match[1]);
}

test('adds the fetched modules to the note form', async () => {
    const { subjectSelect } = await renderApp({
        subjects: [
            { id: 12, name: 'Mathématiques' },
            { id: 23, name: 'Informatique' }
        ]
    });

    assert.match(subjectSelect.innerHTML, /<option value="12">\s*Mathématiques\s*<\/option>/);
    assert.match(subjectSelect.innerHTML, /<option value="23">\s*Informatique\s*<\/option>/);
    assert.equal((subjectSelect.innerHTML.match(/<option/g) ?? []).length, 2);
});

test('averages modules equally within each semester and across the year', async () => {
    const { table } = await renderApp({
        grades: [
            { id: 1, subject: 'Mathématiques', score: 3, trimestre: 1 },
            { id: 2, subject: 'Mathématiques', score: 6, trimestre: 1 },
            { id: 3, subject: 'Informatique', score: 6, trimestre: 1 },
            { id: 4, subject: 'Sciences', score: 3, trimestre: 2 }
        ]
    });

    assert.equal((table.innerHTML.match(/class="module-moyenne"/g) ?? []).length, 3);
    assert.match(table.innerHTML, /Moyenne du module\s*<\/span>\s*4\.50/);
    assert.deepEqual(finalAverages(table.innerHTML), ['5.25', '3.00', '0.00', '0.00', '4.50']);
});

test('renders zero averages when there are no grades or modules', async () => {
    const { table, subjectSelect } = await renderApp();

    assert.equal(subjectSelect.innerHTML, '');
    assert.doesNotMatch(table.innerHTML, /class="module-moyenne"/);
    assert.deepEqual(finalAverages(table.innerHTML), ['0.00', '0.00', '0.00', '0.00', '0.00']);
});
