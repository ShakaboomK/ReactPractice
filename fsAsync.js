const { log } = require('console');
const { readFile, writeFile } = require('fs')

readFile('./Content/first.txt', 'utf-8', (err, data) => {
    if (err) throw err;
    log(data);
})
