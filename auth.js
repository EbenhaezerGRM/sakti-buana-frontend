import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        
        await dbConnect();
        const user = await User.findOne({ email: credentials.email });
        if (!user) return null;
        
        const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);
        if (isPasswordCorrect) {
          return user;
        }
        
        return null;
      }
    })
  ],
  // V V V BAGIAN YANG HILANG ADA DI SINI V V V
  session: {
    strategy: 'jwt', // Menggunakan JSON Web Tokens untuk sesi
  },
  secret: process.env.NEXTAUTH_SECRET, // Kunci rahasia untuk enkripsi sesi
  // ^ ^ ^ AKHIR BAGIAN YANG HILANG ^ ^ ^
  pages: {
    signIn: '/login',
  },
});