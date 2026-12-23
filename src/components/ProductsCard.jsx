import {productsApi} from "../api/productsApi.js";
import { useState, useEffect } from 'react';

export function ProductsCard(){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(()=>{
        async function fetchData(){
            const { products: productsData} = await productsApi();
            setProducts(productsData);
            setTimeout(()=>{
                setLoading(false);
            },1000)
        }
        fetchData();
    },[])


    if(loading){
        return <div>Loading...</div>;
    }


    const productsItems = products.map((product) => {
        return <div key={product.id}>
            <h3>{product.id}</h3>
            <p>{product.title}</p>
            <p>{product.description}</p>
            <p>{product.category}</p>
            <p>{product.price}</p>
        </div>
    })


    console.log(products);
    return (
        <div className="products-card">{productsItems}</div>
    )
};