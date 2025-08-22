import React from 'react'
import useFetchProducts from '../hooks/useFetchProducts'

export default function Products() {
  const {data, isLoading, error} = useFetchProducts()
  console.log(data, isLoading, error, "my error")
  
return (
      <>
      {isLoading && (<p>Loading....</p>)}
      {data && data.map((product)=> <Products product={product}/>)}
      </>
  );
}
