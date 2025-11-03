const TelegramBot = require("node-telegram-bot-api")
//In case kita nggak dapat jawbaan dari dokumentasi maka search source code
require("dotenv").config()
const token = process.env.TELEGRAM_BOT_TOKEN//JAGA BAIK-BAIK KARENA BISA REVOKE DAN DIUTAK-ATIK ORANG LAIN

const bot = new TelegramBot(token,{polling:true})

//listener in general untuk setiap pesan
bot.on("message",(data)=>{
    if(data.text == "tes"){
        bot.sendMessage(data.from.id,"tis")  //mengirim pesan membutuhkan ID pengguna dan pesan output
    }else{
        bot.sendMessage(data.from.id,"👍")
    }
})