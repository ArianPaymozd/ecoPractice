import {
    makeStringEncrypter,
    makeStringDecrypter
} from "string-cipher";

class Cipher {
    constructor() {
        this.commonOptions = {
            algorithm: "aes-256-gcm",
            stringEncoding: "ascii",
            authTagLength: 8,
            ivLength: 8,
            saltLength: 8,
            iterations: 10,
            digest: "sha256"
        }
    }


    customEncrypt = makeStringEncrypter({
        outputEncoding: "hex",
        algorithm: "aes-256-gcm",
        stringEncoding: "ascii",
        authTagLength: 8,
        ivLength: 8,
        saltLength: 8,
        iterations: 10,
        digest: "sha256"
    })

    customDecrypt = makeStringDecrypter({
        inputEncoding: "hex",
        algorithm: "aes-256-gcm",
        stringEncoding: "ascii",
        authTagLength: 8,
        ivLength: 8,
        saltLength: 8,
        iterations: 10,
        digest: "sha256"
    })

    cipherize = async (text, salt) => {
        const cipherText = await this.customEncrypt(text, salt);
        return cipherText;
    }

    decipherize = async (text, salt) => {
        const decipherText = await this.customDecrypt(text, salt)
        return decipherText
    }
}



export default Cipher

