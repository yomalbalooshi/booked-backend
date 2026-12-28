
const middleware = require('./middleware')

const findHashOf = async (pwd) => {

    const hashed123 = await middleware.hashPassword("123")
    
    if(hashed123) {
    
        console.log("hash of 123 =|", hashed123, "|")
    }
}

findHashOf("123")