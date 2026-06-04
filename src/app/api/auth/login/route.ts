import { NextResponse } from "next/server"
import { loginSchema } from "@/lib/validation"
import { getUserByEmail, verifyPassword } from "@/lib/auth"
import { getSession } from "@/lib/session"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = loginSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 })
    }

    const { email, password } = parsed.data

    const user = await getUserByEmail(email)
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    const valid = await verifyPassword(password, user.password)
    if (!valid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    const session = await getSession()
    session.userId = user.id
    session.isLoggedIn = true
    await session.save()

    return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } })
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
