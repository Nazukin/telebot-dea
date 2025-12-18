const TelegramBot = require("node-telegram-bot-api")
//In case kita nggak dapat jawbaan dari dokumentasi maka search source code
require("dotenv").config()
const token = process.env.TELEGRAM_BOT_TOKEN//JAGA BAIK-BAIK KARENA BISA REVOKE DAN DIUTAK-ATIK ORANG LAIN
const Nazbot = require('./app/Nazbot')

const options = {
    polling: true
}
console.log("memulai bot...")
const nazbot = new Nazbot(token,options)

const main = () =>{
    console.log("memulai fitur...")
    //listener in general untuk setiap pesan
    nazbot.getIntroduction()
    //listener sticker saja
    nazbot.getHelp()
    //listener untuk list command yang  tersedia
    nazbot.getSticker()
    //listener teks spesifik menggunakan regex
    nazbot.getHello()
    //listener follower
    nazbot.getFollow()
    //listener quote
    nazbot.getQuote()
    //listener berita
    nazbot.getNews()
    //listener kata dari KBBI
    nazbot.getQuake()
    console.log("fitur sudah siap")
}

main() //untuk memanggil function 
