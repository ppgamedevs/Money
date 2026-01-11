import NextAuth from "next-auth"
import Google from "next-auth/providers/google"

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [Google],
    callbacks: {
        async signIn({ user }) {
            // Allow everyone to sign in, but only specific emails gets admin rights checked later
            return true
        }
    }
})
