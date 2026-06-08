import { app } from './app.js'
import { port } from './config.js'
import { connectMongoDB } from './mongodb_connection/connection.js'

connectMongoDB()

app.listen(port, () => {
    console.log(`listening on port: ${port}`);
})