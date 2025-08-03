import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import connect from '../../../../lib/connect';
import User from '../../../../models/User';

const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ account, profile }) {
    if(account.provider === 'google') {
      try {
        // Connect to the database
        await connect();

        // Check if the user already exists in the database
        const userExists = await User.findOne({ email: profile.email });

        if (!userExists) {
          // If the user doesn't exist, create a new user
          const newUser = new User({
            name: profile.name,
            email: profile.email,
            password: null, // Set password to null for Google authentication
          });

          // Save the new user to the database
          await newUser.save();
        }
      } catch (error) {
        console.error('Error occurred during sign in:', error);
        return false;
      }
    }
    return true;  // Return true to allow sign in
      }
    
  },
  async session({ session, user }) {
    session.user.name = user.name;
    session.user.email = user.email;
    return session;
  }
  
};

// Export both GET and POST methods
export const POST = NextAuth(authOptions);
export const GET = NextAuth(authOptions);
