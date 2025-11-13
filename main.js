const TelegramBot = require("node-telegram-bot-api")
//In case kita nggak dapat jawbaan dari dokumentasi maka search source code
require("dotenv").config()
const token = process.env.TELEGRAM_BOT_TOKEN//JAGA BAIK-BAIK KARENA BISA REVOKE DAN DIUTAK-ATIK ORANG LAIN

const bot = new TelegramBot(token,{polling:true})

//listener in general untuk setiap pesan
bot.on("message",async(data)=>{
    // if(data.text == "halo"){
    //     bot.sendMessage(data.from.id,`Halo juga ${data.from.first_name}`)  //mengirim pesan membutuhkan ID pengguna dan pesan output
    // }
    if(data.text !== "!halo"){
        const botProfile = await bot.getMe()
        bot.sendMessage(data.from.id,`Halo, saya adalah ${botProfile.username} adakah yang bisa saya bantu?`)
    }
})
//listener sticker saja
bot.on("sticker",(data)=>{
    console.log(data)
    bot.sendMessage(data.from.id,data.sticker.emoji) //mengambil emoji asli dari setiap custom emoji
})
//listener teks spesifik menggunakan regex
bot.onText(/^!halo$/,(data)=>{
    bot.sendMessage(data.from.id,"Halo juga sayang! 💖")
})

bot.onText(/^!follow(.+)/,(data,after)=>{ //(.+) mengambil kata-kata setelahnya dan dimasukan ke variabel after
    bot.sendMessage(data.from.id,`Bot sudah menjadi pengikut anda, ${after[1]}`)
})
//listener quote
bot.onText(/!quote$/,async(data)=>{
    //fetch quotes
    const quoteEndpoint = "https://quotes.liupurnomo.com/api/quotes/random"
    try{
        const apiCall = await fetch(quoteEndpoint)
        const response = await apiCall.json()
        const{text} = response.data
        bot.sendMessage(data.from.id,`Quotes hari ini: ${text} `)
    }catch(error){
        bot.sendMessage(data.from.id,"maaf silahkan ulangi lagi 🙏")
    }
})
//listener berita
bot.onText(/!berita$/,async(data)=>{
    const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"
    try{
        const apiCall = await fetch(newsEndpoint)
        const response = await apiCall.json()
        for(let i = 0; i < 3; i++){
            const news = response.posts[i]
            console.log(news.title)
        }
        bot.sendMessage(data.from.id,"Berita hari ini:")
    }catch(err){
        console.log(err)
    }
})