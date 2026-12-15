import { Link } from "@inertiajs/react"

function Hero() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 px-[10%] mt-8 border-b-2 border-real py-5">
            <div className="flex flex-col items-center justify-center">
                <h1 className="text-5xl text-real font-bold text-shadow-lg hover:text-shadow-light duration-300" >The Best Cars</h1>
                <p className="text-xl mt-6 italic font-extralight">Our Techniciens Check Every Part Of The Cars</p>
                <Link className="text-lg mt-3 bg-real text-light px-3 py-2 rounded-full hover:opacity-[0.8]" href="/cars">View Stock
                </Link>
            </div>
            <div>
                <img src="/design/dealership.avif" className="rounded-3xl hover:scale-[1.1] duration-300 overflow-hidden" alt="" />
            </div>
        </section>
    )
}

export default Hero