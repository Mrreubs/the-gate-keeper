import { NextResponse } from "next/server"
import { registerSchema } from "@/lib/validation"
import { createUser, getUserByEmail } from "@/lib/auth"
import { getSession } from "@/lib/session"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = registerSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 })
    }

    const { email, password, name } = parsed.data

    const existing = await getUserByEmail(email)
    if (existing) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 })
    }

    const user = await createUser(email, password, name)

    const session = await getSession()
    session.userId = user.id
    session.isLoggedIn = true
    await session.save()

    return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
