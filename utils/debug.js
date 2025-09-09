const debug = require('debug')

const server = debug('app:server')
const database = debug('app:db')

module.exports = { server, database }
