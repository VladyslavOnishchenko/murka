const api = 'https://dummyjson.com/products';

export async function productsApi () {
    try{
        return await fetch(api).then((res)=> res.json());
    }catch(err){
        console.error(err);
    }
}