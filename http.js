const { log } = require('console')
const http = require('http')
const server = http.createServer((req, res) => {
    log(req)
    res.write(`<h1>Hello This is my first Web Page</h1>`)
    res.end()
})
server.listen(5000);