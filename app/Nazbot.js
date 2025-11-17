const TelegramBot = require('node-telegram-bot-api')

class Nazbot extends TelegramBot{
    constructor(token, options){
        super(token,options) //memanggil parent class untuk menggunakan fungsi parent beserta syarat yang dibutuhkan
    }
    getSticker(){
        this.on('sticker',(data)=>{
            this.sendMessage(data.from.id, data.sticker.emoji) //mengambil emoji asli dari setiap custom emoji
        })
    }
}

module.exports = Nazbot