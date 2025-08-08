"use client"
import React, { useEffect, useState } from 'react'

type Products = {
    id: number, title: string, price: number, description: string, category: string, img: string,
}

export default function Page() {
    const [productsList, setProductsList] = useState<Products[]>([])
    useEffect(() => {
        async function getProducts() {
            const res = await fetch('https://fakestoreapi.com/products')
            const data = await res.json()
            setProductsList(data)
        }
        getProducts()
    }, [])
    return (
    <div>
        {productsList?.map((el) => {
            return (
                <li key={el.id}>
                    name: {el.title}
                    price: {el.price}
                    description: {el.description}
                    category: {el.category}
                </li>
            )
        })}
    </div>
  )
}
