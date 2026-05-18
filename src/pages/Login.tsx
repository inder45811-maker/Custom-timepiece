import { Watch } from 'lucide-react'

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function Login() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #0B1426 0%, #0F1D3A 50%, #162544 100%)' }}
    >
      <div className="w-full max-w-[440px] bg-white rounded-2xl p-10 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Watch className="w-6 h-6 text-[#D4AF37]" />
            <span className="font-display font-bold text-[#0B1426] text-lg tracking-wide">
              CUSTOM TIMEPIECE
            </span>
          </div>
          <h2 className="font-display font-semibold text-[#0B1426] text-xl">
            Welcome Back
          </h2>
          <p className="text-[#94A3B8] text-sm mt-1 font-body">
            Sign in to access your account and orders
          </p>
        </div>

        {/* OAuth */}
        <button
          onClick={() => { window.location.href = getOAuthUrl(); }}
          className="w-full flex items-center justify-center gap-3 bg-[#0B1426] text-white font-body font-medium py-3.5 rounded-lg hover:bg-[#162544] transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
          </svg>
          Sign in with Kimi
        </button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#CBD5E1]/50" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-3 text-[#94A3B8] font-body">or</span>
          </div>
        </div>

        {/* Guest checkout hint */}
        <div className="text-center">
          <p className="text-sm text-[#94A3B8] font-body">
            You can also{' '}
            <a href="/shop" className="text-[#D4AF37] hover:underline font-medium">
              continue as guest
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
