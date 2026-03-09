export type DecodedUser = {
  username: string
  iat?: number
  exp?: number
}

export type ProfileResult =
  | { loggedIn: false }
  | { loggedIn: true; user: DecodedUser }

