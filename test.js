const moment = require('moment-timezone')
var a = moment()
var b = moment("13-06-2019", "DD-MM-YYYY")

console.log('a', a)
console.log('b', b)
console.log('a', a.diff(b, 'years'))