import {productsApi} from "../api/productsApi.js";
import { useState, useEffect } from 'react';

export function ProductsCard(){
    const [products, setProducts] = useState([]);
    useEffect(()=>{
        async function fetchData(){
            const productsData = await productsApi();
            setProducts(productsData);

        }
        fetchData();
        console.log(products);
    },[])

    console.log(products);
    return (
        <div className="products-card">56</div>
    )
};