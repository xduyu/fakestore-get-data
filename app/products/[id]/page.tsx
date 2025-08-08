
async function getProduct(id:string) {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`)
    return res.json()
}

export default async function Page({
    params
}: {
    params: { id: string };
}) {
    const { id } = await params; // idk
    const data = await getProduct(id)
    return (
        <div>
            id: {data.id} <br />
            title: {data.title} <br />
            price: {data.price} <br />
        </div>
    );
}