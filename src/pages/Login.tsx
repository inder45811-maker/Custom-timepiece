import { Watch } from 'lucide-react'

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL
  const appID = import.meta.env.VITE_APP_ID
  const redirectUri = `${window.location.origin}/api/oauth/callback`
  const state = btoa(redirectUri)
  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`)
  url.searchParams.set('client_id', appID)
  url.searchParams.set('redirect_uri', redirectUri)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('scope', 'profile')
  url.searchParams.set('state', state)
  return url.toString()
}

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="w-full max-w-[380px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 mb-3">
            <Watch className="w-5 h-5 text-[#1E293B]" />
            <span className="font-display font-bold text-[#1E293B] text-sm tracking-wide">CUSTOM TIMEPIECE</span>
          </div>
          <h2 className="font-display font-semibold text-[#1E293B] text-lg">Welcome</h2>
          <p className="text-[#9CA3AF] text-xs mt-1">Sign in to access your account</p>
        </div>

        <button
          onClick={() => { window.location.href = getOAuthUrl() }}
          className="w-full flex items-center justify-center gap-2 bg-[#1E293B] text-white font-medium text-xs py-3 rounded-full hover:bg-[#334155] transition-colors"
        >
          Sign in with Kimi
        </button>

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#E5E7EB]" /></div>
          <div className="relative flex justify-center text-[10px]"><span className="bg-white px-3 text-[#9CA3AF]">or</span></div>
        </div>

        <p className="text-center text-xs text-[#9CA3AF]">
          <a href="/shop" className="text-[#1E293B] hover:underline font-medium">Continue as guest</a>
        </p>
      </div>
    </div>
  )
}
