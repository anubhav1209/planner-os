'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createServerClient } from '@supabase/ssr'
import { signupSchema } from '@/lib/utils/validation'

export async function signup(formData: FormData) {
    const supabase = await createClient()

    // Validate input
    const validatedFields = signupSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        role: formData.get('role'),
    })

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.issues[0].message,
        }
    }

    const { email, password, role } = validatedFields.data

    // Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
    })

    if (authError) {
        return {
            error: authError.message,
        }
    }

    if (!authData.user) {
        return {
            error: 'Failed to create user',
        }
    }

    // Get role ID
    console.log('🔍 Fetching role for:', role)
    const { data: roleData, error: roleError } = await supabase
        .from('roles')
        .select('id')
        .eq('name', role)
        .single()

    console.log('📊 Role query result:', { roleData, roleError })

    if (!roleData) {
        console.error('❌ Role not found for:', role)
        return {
            error: 'Invalid role selected',
        }
    }

    console.log('✅ Role found, creating profile...')

    // Create user profile using service role to bypass RLS
    const supabaseAdmin = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        {
            cookies: {
                getAll() { return [] },
                setAll() { },
            },
        }
    )

    console.log('📝 Inserting profile:', { userId: authData.user.id, roleId: roleData.id })

    const { error: profileError } = await supabaseAdmin
        .from('user_profiles')
        .insert({
            id: authData.user.id,
            role_id: roleData.id,
        })

    if (profileError) {
        console.error('❌ Profile creation error:', profileError)
        return {
            error: `Database error saving new user: ${profileError.message}`,
        }
    }

    console.log('✅ Profile created successfully!')

    revalidatePath('/', 'layout')

    // Redirect based on role
    if (role === 'planner') {
        redirect('/planner')
    } else if (role === 'client') {
        redirect('/client')
    } else if (role === 'vendor') {
        redirect('/vendor')
    } else {
        redirect('/')
    }
}
