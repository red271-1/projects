import { Link } from '@inertiajs/react'

function Cards({ latest_cars }) {
    return (
        <section className=' px-[10%] mt-8'>
            <h2 className='text-4xl text-real italic text-center '>Latest Cars</h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 '>
                {latest_cars.map((car, id) => {
                    return (
                        <div key={id} className='bg-light shadow-2xl p-4 m-4 rounded-xl text-black flex flex-col justify-between'>
                            <div className='flex justify-center'>
                                <img src={`/img/${car.image}`} className="w-full max-h-20 object-cover rounded-3xl" alt="" />
                            </div>
                            <div className='text-real font-mono'>{car.name}</div>

                            <div className='text-real'>{car.price} <span className='font-bold'>DH</span></div>

                            <div className=''>
                                <h3 className='font-bold'>Description</h3>
                                {car.description}
                            </div>
                            <div className='shadow-lg rounded-xl p-1'>
                                <h3 className="font-bold">Category</h3>
                                {car.category?.name ?? "no category"}
                            </div>
                            <Link className='text-xl font-medium bg-accent px-3 py-1 rounded-2xl hover:transform-3d'>Buy
                            </Link>
                        </div>
                    )
                }
                )}
            </div>
        </section>
    )
}

export default Cards