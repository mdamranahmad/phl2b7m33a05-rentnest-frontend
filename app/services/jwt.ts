import jwt, { JwtPayload, SignOptions } from "jsonwebtoken"

const createToken = (
  payload: JwtPayload,
  secret: string,
  expiresIn: SignOptions
) => {
  const newToken = jwt.sign(payload, secret, { expiresIn } as SignOptions)

  return newToken
}

const tokenVerification = (token: string, secretKey: string) => {
  try {
    const varifiedToken = jwt.verify(token, secretKey)
    return {
      success: true,
      data: varifiedToken,
    }
  } catch (error: any) {
    console.log("Token Verification Failed: ", error)
    return {
      success: false,
      error: error.message,
    }
  }
}

export const jwtUtils = {
  tokenVerification,
  createToken,
}
