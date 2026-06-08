const env = process.env

const port = env.PORT || 4000
const mongodb_url = env.MONGO_URL


export { 
    port,
    mongodb_url 
}