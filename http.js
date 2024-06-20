const { log } = require('console')
const http = require('http')
const server = http.createServer((req, res) => {
    // log(req)
    // res.write(`<h1>Hello This is my first Web Page</h1>`)
    // res.end()
    if (req.url === '/') {
        res.end('<h1>Hi this is the Homepage that you are loking for</h1>')
    }
    else if (req.url === '/about') {
        res.end(`<h1>This is about section of the web page</h1>`)
    }
    else {
        res.end(
            `<h1>Oppsideasy</h1>
        <p>You just Don't know the end Point, Happy Journey!</p>
        <a href="/">Back to Home</a>
        `
        )
    }
})
server.listen(5000);