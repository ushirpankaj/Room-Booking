import crypto from 'crypto'

const hashedPassword = (password) => {
    return crypto.createHash('sha256').update(password).digest('hex')
}

export { hashedPassword }
