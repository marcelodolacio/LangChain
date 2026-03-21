import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from '../src/server.ts'


test('command upper transforma a mensagem em MAIÚSCULO', async () => {
    const app = createServer()
    const msg = 'make THis message UPPER please!'
    const expected = msg.toUpperCase()
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: msg })
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})

test('command lower transforma a mensagem em minúsculo', async () => {
    const app = createServer()
    const msg = 'MAKE THIS MESSAGE LOWER PLEASE!'
    const expected = msg.toLowerCase()
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: msg })
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})

test('comando desconhecido retorna mensagem de fallback', async () => {
    const app = createServer()
    const msg = 'HEY THERE!'
    const expected = 'Comando não identificado'
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: msg })
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})
