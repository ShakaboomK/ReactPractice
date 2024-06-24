const { log } = require('console')
const { readFile, writeFile } = require('fs')
const util = require('util')
const readFilePromise = util.promisify(readFile)
const writeFilePromise = util.promisify(writeFile)

async function start(path) {
    try {
        const first = await readFilePromise(path, 'utf8')
        const second = await readFilePromise(path, 'utf8')

        await writeFilePromise(
            './Content/result-mind-boo.txt',
            `THIS IS AWESOME : ${first} ${second}`,
        )
        log(first, second)
    }
    catch (error) {
        log(error)
    }
}

start('./Content/first.txt')