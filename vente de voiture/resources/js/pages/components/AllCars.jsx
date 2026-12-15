import {Link} from "@inertiajs/react"

function AllCars({ cars, categories, activeCategory }) {
    const tabs =[{id : null, name : "ALL"}, ...categories];
    return (
        <>
            <section className="px-[10%] my-4 ">
                <h1 className="text-2xl">All Cars</h1>
                <div className="bg-light text-real w-fit p-2 rounded-xl flex justify-start gap-2">
                    {tabs.map((tab) => {
                        const isActive = Number(activeCategory ?? 0) === Number(tab.id ?? 0);

                        return(
                            <Link key={tab.id ?? "all"}   href={tab.id ? `/cars/${tab.id}` : "/cars"} className={`text-3xl ${isActive ? `bg-accent` : `hover:bg-accent`} duration-300 text-lg rounded-xl p-1`}>{tab.name}</Link>
                        )
                    })}
                    {cars.length === 0 && (
                        <p>hekkki</p>
                    )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mt-2">
                    {cars.map((car) =>
                    (
                        <div key={car.id} className='bg-light shadow-2xl p-4 rounded-xl text-black flex flex-col justify-between'>
                            <div className='flex justify-center'>
                                <img src={`/img/${car.image}`} className="w-full max-h-30 object-contain"  alt="" />
                            </div>
                            <div className='text-real font-mono'>{car.name}</div>

                            <div className=''>{car.price} <span className='font-bold'>DH</span></div>

                            <div className='shadow-lg p-2 rounded-xl mb-1'>
                                <h3 className='font-bold'>Description</h3>
                                {car.description}
                            </div>
                            <div>
                                <h3 className="font-bold">Category</h3>
                                {car.category?.name ?? "no category" }
                            </div>
                            <Link>
                                <button className='text-lg font-medium bg-accent px-2 py-1 rounded-2xl hover:transform-3d '>Buy</button>
                            </Link>
                        </div>
                    )
                    )
                    }
                </div>
            </section>
        </>
    )
}

export default AllCars