const os = require('os')

console.log(os.userInfo());
// system uptime in hours
console.log(`the system uptime is ${os.uptime}`);

const currentOs = {
    name: os.type(),
    release: os.release(),
    totalmem: os.totalmem(),
    freemem: os.freemem(),
}
console.log(currentOs);