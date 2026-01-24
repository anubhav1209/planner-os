'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { validateCredentials } from '@/lib/mock-auth'

export async function login(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const user = validateCredentials(email, password)

    if (!user) {
        return { error: 'Invalid credentials' }
    }

    // Create session
    const cookieStore = await cookies()
    cookieStore.set('session', JSON.stringify({
        userId: user.id,
        email: user.email,
        role: user.role,
        name: user.name
    }), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    // Redirect based on role
    redirect(`/${user.role}`)
}
