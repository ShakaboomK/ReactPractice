const http = require('http')
const server = http.createServer((req, res) => {
    res.write(`Hello This is my first Web Page`)
    res.end()
})
server.listen(5000);