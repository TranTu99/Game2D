var electron = require('electron')
electron.app.on('ready',function(){
   var win = new electron.BrowserWindow({width:600,height:600})
   win.loadFile('index.html')
})