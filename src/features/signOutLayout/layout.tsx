import SocialMediaBar from './components/SocialMediaBar'
import SignOutTopbar from './components/SignOutTopbar'
import Footer from './components/Footer'

export default function SignOutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className='relative flex min-h-screen w-full flex-col bg-[#222426]'>
      {/* Social + Top bar */}
      <div className='relative z-50 m-0 p-0'>
        <SocialMediaBar />
        <SignOutTopbar />
      </div>

      {/* CONTENT — zero padding, zero marginesów */}
      <main className='m-0 w-full flex-1 bg-white'>{children}</main>

      <Footer />
    </div>
  )
}
