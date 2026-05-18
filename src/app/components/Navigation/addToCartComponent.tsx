"use client"
import { useState } from "react";

export default function AddToCartComponent(){
    //creating state 
    //   state  ,functionUpdateSate    0 is initialize value can be string, generic..
    //      |        |                 |
    const [count, setCount] = useState(0);

    //update state value 
    //setCount(count+1);

   return(
    <>
    <h1>Cart: {count}</h1>
    <button className="border p-4 rounded"
    onClick={()=> setCount(count+1)}
    >Add to Cart</button>
    </>

   )
}