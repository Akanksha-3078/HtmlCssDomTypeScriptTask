interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

async function getdata(): Promise<Product[]> {
    const response = await fetch("https://fakestoreapi.com/products/1");
    const data: Product[] = await response.json();
    return data;
}
getdata().then(console.log);
getdata()
.then((res) => {
    console.log(res);
})
.catch((rej) => {
    console.log(rej);
    
})