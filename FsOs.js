const { log } = require('console')
const { readFileSync, writeFileSync } = require('fs')

const first = readFileSync('./Content/first.txt', 'utf8')
const second = readFileSync('./Content/second.txt', 'utf8')
//logs the content of the provided text files 
// console.log(first, second); 

//writing a new file -> {if the file don't exist then node will create one and here the same happens}

// writeFileSync('./Content/result-sync.txt', `Here is the result set : ${first}, ${second}`)
//log the contents of the newly created file
const newFile = readFileSync('./Content/result-sync.txt', 'utf8')
log(newFile)