import { getAllProducts } from '@/lib/product/data';
import React from 'react';
import { ProductCard } from './ProductCard';

const PopularProduct = async() => {
    const productData = await getAllProducts()
    console.log(productData)
    return (
        <div>
            <h1>Popular Products</h1>
            <div className='grid grid-cols-4 gap-3'>
                {
                    productData.map(product => <ProductCard key={product._id}
                    product={product}/>)
                        
                }
            </div>
        </div>
    );
};

export default PopularProduct;