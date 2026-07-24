var sign = require('./src/signer.js');

var body =
  'hashed_id=032a175bdb2f83acbea80393bf3fe8c6b2ee8ea0dfe53c0d5090ed2e269fd4e3&type=3&aid=1459';
var mstoken = 'msToken cookie';
var useragent =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36';
var url =
  'https://login-no1a.www.tiktok.com/passport/web/region/?aid=1988&app_name=tiktok_web&device_platform=web_pc';

signed = sign({
  url: url,
  userAgent: useragent,
  msToken: mstoken,
  body: body,
  perf: { txr: 105, tfr: 13, ixr: 15, ifr: 6 },
  envcode: 65,
  ubcode: 8,
});

console.log(signed);
