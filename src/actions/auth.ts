'use server'

import { redirect } from 'next/navigation'
import bcrypt from 'bcrypt'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { signupSchema, loginSchema } from '@/lib/validation'

// ─── Sign Up ─────────────────────────────────────────────────────────────────
export async function signupAction(formData: FormData) {
  const raw = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  // Server-side validation
  const parsed = signupSchema.safeParse(raw)
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    return { error: Object.values(errors).flat()[0] ?? 'Validation failed' }
  }

  const { name, email, password } = parsed.data

  // Check if user already exists
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return { error: 'An account with this email already exists.' }
  }

  // Hash password with bcrypt (cost factor 12)
  const hashedPassword = await bcrypt.hash(password, 12)

  // Create user
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword },
  })

  // Create session
  const session = await getSession()
  session.userId = user.id
  session.name = user.name ?? name
  session.email = user.email
  session.isLoggedIn = true
  await session.save()

  redirect('/dashboard')
}

// ─── Log In ───────────────────────────────────────────────────────────────────
export async function loginAction(formData: FormData) {
  const raw = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  // Server-side validation
  const parsed = loginSchema.safeParse(raw)
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    return { error: Object.values(errors).flat()[0] ?? 'Validation failed' }
  }

  const { email, password } = parsed.data

  // Look up user
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    // Constant-time response to prevent user enumeration
    await bcrypt.hash('prevent-timing-attack', 12)
    return { error: 'Invalid email or password.' }
  }

  // Verify password
  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    return { error: 'Invalid email or password.' }
  }

  // Create session
  const session = await getSession()
  session.userId = user.id
  session.name = user.name ?? email
  session.email = user.email
  session.isLoggedIn = true
  await session.save()

  redirect('/dashboard')
}

// ─── Log Out ──────────────────────────────────────────────────────────────────
export async function logoutAction() {
  const session = await getSession()
  session.destroy()
  redirect('/')
}
