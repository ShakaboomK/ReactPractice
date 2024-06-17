const os = require('os')

console.log(os.userInfo());
// system uptime in hours
console.log(((os.uptime()) / 60) / 60);