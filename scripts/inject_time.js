var d = new Date();
var h = String(d.getHours()).padStart(2, '0');
var m = String(d.getMinutes()).padStart(2, '0');
var dd = String(d.getDate()).padStart(2, '0');
var mm = String(d.getMonth() + 1).padStart(2, '0');
var yy = d.getFullYear();
var stamp = '[' + yy + '-' + mm + '-' + dd + ' ' + h + ':' + m + ']';
console.log(stamp + ' Always start every text response with [YYYY-MM-DD HH:MM] using the time shown here. This includes after code blocks.');
