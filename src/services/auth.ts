import { supabase } from '@/lib/supabase'
import { SignInInput, SignUpInput } from '@/schemas/logbook'

export async function signIn(input: SignInInput) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: input.email,
      password: input.password,
    })

    if (error) throw error
    return data
  } catch (error) {
    console.error('Error signing in:', error)
    throw error
  }
}

export async function signUp(input: SignUpInput) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
    })

    if (error) throw error
    return data
  } catch (error) {
    console.error('Error signing up:', error)
    throw error
  }
}

export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  } catch (error) {
    console.error('Error signing out:', error)
    throw error
  }
}

export async function getCurrentUser() {
  try {
    const { data, error } = await supabase.auth.getUser()
    if (error) throw error
    return data.user
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}
