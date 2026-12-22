const fs = require('fs');
const path = require('path');

const pageSource = fs.readFileSync(path.join(__dirname, 'KravMagAJLPage.js'), 'utf8');

describe('KravMagAJLPage Calameo integration', () => {
  test('uses the winter 2026 magazine embed instead of the autumn 2026 issue', () => {
    expect(pageSource).toContain('KRAV MAG AJL HIVER 2026');
    expect(pageSource.split('https://www.calameo.com/books/0080445074e5ba5164372')).toHaveLength(3);
    expect(pageSource).toContain('Hiver 2026');
    expect(pageSource).toContain('v.calameo.com/?bkcode=0080445074e5ba5164372&mode=mini');
    expect(pageSource).not.toContain('008044507a4a135f1e12a');
    expect(pageSource).not.toContain('Automne 2026');
  });
});
