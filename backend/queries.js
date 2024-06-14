import pg from 'pg'
const { Client } = pg
const client = new Client()
await client.connect()

const res = await client.query()
console.log(res.rows[0].message) // Hello world!
await client.end()