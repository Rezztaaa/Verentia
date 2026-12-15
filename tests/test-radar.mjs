import assert from 'node:assert/strict';
import worker, {
    normalize,
    collect,
    refresh
} from '../workers/radar.mjs';

const KEY = 'radar-v1';

const now = new Date('2026-12-15T12:00:00Z');

const record = {
    DOI: '10.1234/TEST',
    title: ['<i>Test</i>'],
    published: {
        'date-parts': [[2026, 12, 14]]
    },
    author: [
        { given: 'A', family: 'B' }
    ]
};

// 1. Normalizacion de publicaciones

assert.equal(
    normalize(record, 'physics').title,
    'Test'
);

assert.equal(
    normalize(record, 'physics').doi,
    '10.1234/test'
);

// 2. Rechazo de fechas invalidas

assert.equal(
    normalize({
        ...record,
        published: {
            'date-parts': [[2026, 12, 32]]
        }
    }, 'x'),
    null
);

// 3. Rechazo de DOI invalidos

assert.equal(
    normalize({
        ...record,
        DOI: 'javascript:bad'
    }, 'x'),
    null
);

// 4. Simulacion de la API de Crossref

let calls = 0;

const mock = async u => {
    assert.equal(u.hostname, 'api.crossref.org');

    calls++;

    return Response.json({
        message: {
            items: [record, record]
        }
    });
};

// 5. Recopilacion y eliminacion de duplicados

const result = await collect(mock, now);

assert.equal(calls, 6);
assert.equal(result.items.length, 1);

// 6. Simulacion del almacenamiento Cloudflare KV

let saved;

const env = {
    RADAR_KV: {
        put: async (k, v) => {
            assert.equal(k, KEY);
            saved = v;
        },

        get: async () => saved
    },

    ASSETS: {
        fetch: async () => new Response('asset')
    }
};

// 7. Actualizacion del catalogo

await refresh(env, mock, now);

const previous = saved;

// 8. Conservacion del catalogo ante errores

await assert.rejects(
    refresh(
        env,
        async () => new Response('', {
            status: 429
        }),
        now
    )
);

assert.equal(saved, previous);

// 9. Comprobacion de la API del radar

const response = await worker.fetch(
    new Request('https://example.com/api/radar'),
    env
);

const data = await response.json();

assert.equal(data.items.length, 1);

// 10. Comprobacion de archivos estaticos

assert.equal(
    await (
        await worker.fetch(
            new Request('https://example.com/'),
            env
        )
    ).text(),
    'asset'
);

// 11. Rechazo de metodos HTTP no permitidos

assert.equal(
    (
        await worker.fetch(
            new Request(
                'https://example.com/api/radar',
                { method: 'POST' }
            ),
            env
        )
    ).status,
    405
);

console.log('Radar: pruebas simuladas superadas');