import app from './app.js'
import connectDataBase from './src/config/db.config.js'

app.listen(3000,()=>{
    connectDataBase()
    console.log("server starts at port no 3000")
})