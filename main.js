const TelegramBot = require("node-telegram-bot-api")
//In case kita nggak dapat jawbaan dari dokumentasi maka search source code
require("dotenv").config()
const token = process.env.TELEGRAM_BOT_TOKEN//JAGA BAIK-BAIK KARENA BISA REVOKE DAN DIUTAK-ATIK ORANG LAIN
const Nazbot = require('./app/Nazbot')

const options = {
    polling: true
}

const nazbot = new Nazbot(token,options)


//listener in general untuk setiap pesan
nazbot.on("message",async(data)=>{
    // if(data.text == "halo"){
    //     bot.sendMessage(data.from.id,`Halo juga ${data.from.first_name}`)  //mengirim pesan membutuhkan ID pengguna dan pesan output
    // }
    if(data.text !== "!halo"){
        const botProfile = await nazbot.getMe()
        nazbot.sendMessage(data.from.id,`Halo, saya adalah ${botProfile.username} adakah yang bisa saya bantu?`)
    }
})
//listener sticker saja
nazbot.getSticker()
//listener teks spesifik menggunakan regex
nazbot.onText(/^!halo$/,(data)=>{
    nazbot.sendMessage(data.from.id,"Halo juga sayang! 💖")
})

nazbot.onText(/^!follow(.+)/,(data,after)=>{ //(.+) mengambil kata-kata setelahnya dan dimasukan ke variabel after
    nazbot.sendMessage(data.from.id,`Bot sudah menjadi pengikut anda, ${after[1]}`)
})
//listener quote
nazbot.onText(/!quote$/,async(data)=>{
    //fetch quotes
    const quoteEndpoint = "https://quotes.liupurnomo.com/api/quotes/random"
    try{
        const apiCall = await fetch(quoteEndpoint)
        const response = await apiCall.json()
        const{text} = response.data
        nazbot.sendMessage(data.from.id,`Quotes hari ini: ${text} `)
    }catch(error){
        nazbot.sendMessage(data.from.id,"maaf silahkan ulangi lagi 🙏")
    }
})
//listener berita
nazbot.onText(/!berita$/,async(data)=>{
    const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"
    const maxNews = 5
    nazbot.sendMessage(data.from.id,"Sedang memuat berita hari ini")
    try{
        const apiCall = await fetch(newsEndpoint)
        const response = await apiCall.json()
        for(let i = 0; i < maxNews; i++){ //looping untuk mengambil berita dari API
            const news = response.posts[i]
            const {title, image, headline} = news
            nazbot.sendPhoto(data.from.id,image,{caption:`${title}\n\n ${headline}`})
        }
    }catch(err){
        console.log(err)
    }
})