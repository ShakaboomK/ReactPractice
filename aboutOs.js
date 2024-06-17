const os = require('os')

console.log(os.userInfo());
// system uptime in hours
console.log(`the system uptime is ${os.uptime}`);