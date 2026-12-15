import { Link } from '@inertiajs/react'


function Layout({children}) {
  return (
    <div className='min-h-screen'>
        {/* the header */}
        <header className='flex justify-between items-center bg-real py-4 px-[10%]' >
            <div>
                <img src="/design/logo.jpg" className='w-16 m-2 rounded-full' alt="logo-fly" />
            </div>

            <nav className='flex gap-8 text-xl text-light '>
                <Link className='hover:underline duration-200' href="/">Home</Link>
                <Link className='hover:underline duration-200' href="/cars">Cars</Link>
                <Link className='hover:underline duration-200 ' href="/contact">Contact</Link>
            </nav>
        </header>
        {/* the main (the dynamic content)*/}
        <main>
            {children}
        </main>

        {/* the  foooter */}
        <footer className='px-[20%] py-3 flex flex-col items-center text-light bg-real gap-3 '>
            <nav className='flex justify-center gap-4 text-xl'>
                <Link href="/" className='hover:underline duration-200 '>Home</Link>
                <Link href="/cars" className='hover:underline duration-200 '>Cars</Link>
                <Link href="/Contact" className='hover:underline duration-200 '>Contact</Link>
            </nav>
            <div className='block'>
                &copy; 2026  CarsLibrary.
            </div>
        </footer>
    </div>
  )
}

export default Layout 