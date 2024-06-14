import pg from 'pg'
const { Client } = pg
const client = new Client({
    user: 'postgres',
    password: 'postgres',
    port: 5432,
    database: 'postgres',
})
await client.connect()

const res = await client.query()
console.log(res.rows[0].message) // Hello world!
await client.end()