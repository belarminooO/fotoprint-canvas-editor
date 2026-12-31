import test from 'node:test';
import assert from 'node:assert/strict';

// O browser tem a classe Image, o Node nao
globalThis.Image = class {
    addEventListener() {}
};

const { FotoPrint, Pool } = await import('../TP_4/FotoPrint/js/FotoPrint.js');

function createApp() {
    const app = new FotoPrint();
    app.init();
    return app;
}

test('every object of the palette can be selected, inserted and resized', () => {
    const points = { R: [35, 50], O: [110, 50], H: [190, 60], B: [300, 64], G: [420, 60], E: [550, 70] };

    for (const [name, [x, y]] of Object.entries(points)) {
        const app = createApp();
        assert.ok(app.selectObj(x, y), name);
        assert.equal(app.selectedItem.name, name);
        assert.ok(app.insertSelectedObj(200, 200));

        const [object] = app.shpinDrawing.stuff;
        const before = JSON.stringify(object);
        app.changeLastObjectSize('1.5');
        assert.notEqual(JSON.stringify(object), before, name);
        app.changeLastObjectSize('0.7');
        app.changeLastObjectSize('1');
        const { originalSize, ...restored } = object;
        assert.equal(JSON.stringify(restored), before, `${name} goes back to its size`);
    }
});

test('inserts text and rejects empty text', () => {
    const app = createApp();
    const canvas = { width: 800, height: 480 };

    assert.equal(app.insertText('  ', canvas), false);
    assert.equal(app.insertText(null, canvas), false);
    assert.equal(app.insertText(' Hello ', canvas), true);
    assert.equal(app.shpinDrawing.stuff[0].text, 'Hello');
});

test('uploaded images keep their proportions', () => {
    const app = createApp();
    app.insertImage('photo.png', 2000, 1000);

    const [picture] = app.shpinDrawing.stuff;
    assert.equal(picture.w, 240);
    assert.equal(picture.h, 120);
});

test('dragging brings the object to the front and moves it', () => {
    const app = createApp();
    app.selectObj(35, 50);
    app.insertSelectedObj(35, 50);
    app.selectObj(420, 60);
    app.insertSelectedObj(420, 60);

    assert.ok(app.dragObj(35, 50));
    app.moveObj(135, 150);
    const last = app.shpinDrawing.stuff.at(-1);
    assert.equal(last.name, 'R');
    assert.ok(last.mouseOver(135, 150));
});

test('the pool respects its maximum size', () => {
    globalThis.alert = () => {};
    const pool = new Pool(1);
    pool.insert('a');
    pool.insert('b');
    assert.deepEqual(pool.stuff, ['a']);
});
