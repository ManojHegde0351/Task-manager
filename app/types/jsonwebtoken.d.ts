declare module "jsonwebtoken" {
  export type Secret = string | Buffer

  export interface SignOptions {
    expiresIn?: string | number
    audience?: string | string[]
    issuer?: string
    subject?: string
    notBefore?: string | number
    algorithm?: string
    header?: Record<string, unknown>
    mutatePayload?: boolean
    noTimestamp?: boolean
    keyid?: string
  }

  export interface VerifyOptions {
    audience?: string | string[]
    issuer?: string | string[]
    subject?: string
    algorithms?: string[]
    clockTolerance?: number
    maxAge?: string | number
    ignoreExpiration?: boolean
    ignoreNotBefore?: boolean
  }

  export interface JwtPayload {
    // Standard JWT claims
    iss?: string
    sub?: string
    aud?: string | string[]
    exp?: number
    nbf?: number
    iat?: number
    jti?: string
    // Custom claims
    [key: string]: unknown
  }

  export function sign(payload: string | Buffer | object, secretOrPrivateKey: Secret, options?: SignOptions): string

  export function verify(token: string, secretOrPublicKey: Secret, options?: VerifyOptions): JwtPayload | string

  export function decode(token: string, options?: { json?: boolean }): null | JwtPayload | string

  const _default: {
    sign: typeof sign
    verify: typeof verify
    decode: typeof decode
  }

  export default _default
}
