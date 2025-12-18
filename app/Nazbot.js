const TelegramBot = require('node-telegram-bot-api')
const commands = require('../ilbs/commands')
const {helpText, invalidCommand} = require('../ilbs/constant')

class Nazbot extends TelegramBot{
    constructor(token, options){
        super(token,options) //memanggil parent class untuk menggunakan fungsi parent beserta syarat yang dibutuhkan
        this.on("message",(data)=>{
            const checkCommand = Object.values(commands).some(keyword => keyword.test(data.text)) //validasi input dengan command yang sudah ada
            if(!checkCommand || data.sticker == false){
                console.log("Invalid Command triggered by: " + data.from.username)
                this.sendMessage(data.from.id,invalidCommand,{
                    //membuat tombol untuk memunculkan bantuan
                    reply_markup: {
                        inline_keyboard: [
                            [
                                {
                                    text: "Panduan Pengguna",
                                    callback_data: "go_to_help"
                                }
                            ]
                        ]
                    }
                })
            }
        })
        //pemanggilan variabel helpText untuk 
        this.on("callback_query",(callback)=>{
            const callbackName = callback.data
            if(callbackName == "go_to_help"){
                this.sendMessage(callback.from.id,helpText)
            }
        })
    }
    getIntroduction(){
        this.on("message",async(data)=>{
            if(data.text !== "!halo" && "!follow" && "!quote" && "!berita" && data.sticker == true){
            const botProfile = await this.getMe()
            this.sendMessage(data.from.id,`Halo, saya adalah ${botProfile.username} adakah yang bisa saya bantu?`)
    }
        })
    }
    getHelp(){
        this.onText(commands.help, (data)=>{
            this.sendMessage(data.from.id,helpText)
        })
    }
    getHello(){
        this.onText(commands.hello,(data)=>{
            this.sendMessage(data.from.id,"Halo juga sayang! 💖")
        })
    }
    getFollow(){
        this.onText(/^!follow(.+)/,(data,after)=>{ //(.+) mengambil kata-kata setelahnya dan dimasukan ke variabel after
            this.sendMessage(data.from.id,`Bot sudah menjadi pengikut anda, ${after[1]}`)
        })
    }
    getSticker(){
        this.on('sticker',(data)=>{
            console.log("Sticker triggered by: " + data.from.username)
            this.sendMessage(data.from.id, data.sticker.emoji) //mengambil emoji asli dari setiap custom emoji
        })
    }
    getQuote(){
        this.onText(commands.qoute,async(data)=>{
        console.log("Quote triggered by: " + data.from.username)
        //fetch quotes
        const quoteEndpoint = "https://quotes.liupurnomo.com/api/quotes/random"
        try{
            const apiCall = await fetch(quoteEndpoint)
            const response = await apiCall.json()
            const{text} = response.data
            this.sendMessage(data.from.id,`Quotes hari ini: ${text} `)
        }catch(err){
            this.sendMessage(data.from.id,"maaf silahkan ulangi lagi 🙏")            
        }
        })
    }
    getNews(){
        this.onText(commands.news,async(data)=>{
            console.log("News triggered by: " + data.from.username)
            const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"
            const maxNews = 5
        this.sendMessage(data.from.id,"Sedang memuat berita hari ini")
        try{
            const apiCall = await fetch(newsEndpoint)
            const response = await apiCall.json()
            for(let i = 0; i < maxNews; i++){ //looping untuk mengambil berita dari API
                const news = response.posts[i]
                const {title, image, headline} = news
                this.sendPhoto(data.from.id,image,{caption:`${title}\n\n ${headline}`})
        }
        }catch(err){
            console.log(err)
        }
        })      
    }
    getQuake(){
        const QuakeEndpoint = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json"
        try{
            this.onText(commands.quake,async(data)=>{
                console.log("Quake triggered by: " + data.from.username)
                const apiCall = await fetch(QuakeEndpoint)
                const res = await apiCall.json()
                const {gempa} = res.Infogempa
                const {Tanggal,Jam,Magnitude,Kedalaman,Wilayah,Dirasakan,Shakemap} = gempa
                const imgSourceUrl = "https://data.bmkg.go.id/DataMKG/TEWS/"+Shakemap
                this.sendPhoto(data.from.id,imgSourceUrl,{
                    caption:`                   
                    Info gempa terbaru:
                    
                    Tanggal: ${Tanggal}
                    Jam: ${Jam}
                    Magtitude: ${Magnitude} SR
                    Kedalaman: ${Kedalaman}
                    Wilayah: ${Wilayah}
                    Dirasakan: ${Dirasakan}`
                })
            })
        }catch(err){
            console.log(err)
        }
    }
}

module.exports = Nazbot