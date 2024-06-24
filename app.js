const { log } = require('console')
const { readFile, writeFile } = require('fs')
const util = require('util')
const readFilePromise = util.promisify(readFile)
const writeFilePromise = util.promisify(writeFile)

async function start() {
    try {
        const first = await readFilePromise('./content/first.txt', 'utf8')
        const second = await readFilePromise('./content/second.txt', 'utf8')

        await writeFilePromise(
            './context/result-mind-boo.txt',
            `THIS IS AWESOME : ${first} ${second}`,
        )
        log(first, second)
    }
    catch (error) {
        log(error)
    }
}