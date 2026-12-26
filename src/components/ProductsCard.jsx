import {productsApi} from "../api/productsApi.js";
import {useState, useEffect} from 'react';

export function ProductsCard() {
    const [products, setProducts] = useState([]);
    const [isLoading, setLoading] = useState(true);
    const [filteredProducts, setFilteredProducts] = useState([]);


const handlerFilterProducts = (e)=>{

    const searchProducts = products.filter((product) => (
        product.title.toLowerCase().includes(e.target.value.trim().toLowerCase())

    ));
    setFilteredProducts(searchProducts);

}

    useEffect(() => {
        async function fetchData() {
            const {products: productsData} = await productsApi();
            setProducts(productsData);
            setFilteredProducts(productsData);
            setTimeout(() => {
                setLoading(false);
            }, 1000)
        }

        fetchData();
    }, [])



    return (
        <main className="min-h-screen bg-stone-50 text-stone-950">
            <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
                <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-4xl font-bold tracking-tight">Products</h1>
                    <label className="relative sm:w-80">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="2" strokeLinecap="round"
                             className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-stone-500">
                            <circle cx="10.5" cy="10.5" r="7"/>
                            <path d="m16 16 5 5"/>
                        </svg>
                        <input onChange={(e)=> handlerFilterProducts(e)} type="search" aria-label="Search products" placeholder="Search products..."
                               className="w-full rounded-full border border-stone-200 bg-white py-3 pr-4 pl-12 shadow-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100"/>
                    </label>
                </header>
                {isLoading ? (
                    <p role="status" className="py-20 text-center text-stone-500 motion-safe:animate-pulse">
                        Loading...
                    </p>
                ) : (
                    <div className="products-card grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredProducts.map((product) => (
                            <article key={product.id}
                                     className="group flex flex-col rounded-3xl border border-stone-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-lg">
                                <div className="aspect-5/4 overflow-hidden rounded-2xl bg-stone-100">
                                    <img src={product.thumbnail} alt={product.title} loading="lazy"
                                         className="size-full object-contain p-4 drop-shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"/>
                                </div>
                                <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="rounded-full bg-teal-50 px-3 py-1 font-semibold text-teal-800 capitalize">
                                            {product.category}
                                        </span>
                                        <span className="font-mono text-stone-500">#{product.id}</span>
                                    </div>
                                    <h2 className="mt-3 text-lg leading-snug font-semibold tracking-tight">
                                        {product.title}
                                    </h2>
                                    <p className="mt-2 mb-5 line-clamp-3 text-sm leading-6 text-stone-600">
                                        {product.description}
                                    </p>
                                    <p className="mt-auto border-t border-stone-100 pt-4 text-2xl font-bold tracking-tight">
                                        ${product.price.toFixed(2)}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}
