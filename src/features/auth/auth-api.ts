import type { AuthUser, Role } from './auth-store'

/**
 * SEMENTARA: akun tiruan. Ganti isi fungsi di bawah dengan
 * api.post('/auth/login') dan api.post('/auth/logout') saat backend siap.
 */
interface MockAccount extends AuthUser {
  password: string
}

const MOCK_ACCOUNTS: MockAccount[] = [
  { id: '1', name: 'Super Admin', username: 'superadmin', password: 'admin123', role: 'SUPERADMIN' },
  { id: '2', name: 'Pemilik Warung', username: 'owner', password: 'owner123', role: 'OWNER' },
  { id: '3', name: 'Kasir 1', username: 'kasir', password: 'kasir123', role: 'CASHIER' },
]

export const DEMO_ACCOUNTS: { username: string; password: string; role: Role }[] =
  MOCK_ACCOUNTS.map(({ username, password, role }) => ({ username, password, role }))

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function loginRequest(input: {
  username: string
  password: string
}): Promise<AuthUser> {
  await sleep(600)
  const account = MOCK_ACCOUNTS.find(
    (a) => a.username === input.username.trim() && a.password === input.password,
  )
  if (!account) throw new Error('Username atau password salah')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _password, ...user } = account
  return user
}

export async function logoutRequest(): Promise<void> {
  await sleep(200)
}
