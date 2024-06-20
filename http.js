const http = require('http')
const server = http.createServer((req, res) => {
    res.write(`<h1>Hello This is my first Web Page</h1>`)
    res.end()
})
server.listen(5000);