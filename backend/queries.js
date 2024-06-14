const Pool = require('pg').Pool
const pg = new Pool({
    user: 'postgres',
    password: 'postgres',
    port: 5432,
    database: 'postgres',
})

const getEvents = (request, response) => {

    pg.query('SELECT * FROM calendar_events ORDER BY event_id ASC',
        (error, results) => {
        if (error) {
            throw error
        }
        response.status(200).json(results.rows)
    })
}

const createEvent = (request, response) => {
    const { date, description, user_id } = request.body
    //yyyy/mm/dd
    pg.query('INSERT INTO calendar_events (event_date, description, user_id) VALUES ($1, $2, $3)',
        [date, description, user_id],
        (error, results) => {
        if (error) {
            throw error
        }
        response.status(201).send(`Event added`)
    })
}

module.exports = {
    getEvents,
    createEvent
}
