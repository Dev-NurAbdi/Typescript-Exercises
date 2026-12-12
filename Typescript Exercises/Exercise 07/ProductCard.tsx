interface ProductCardProps {
name: string,
price: number,
description?: string
}
const  ProductCard= (props: ProductCardProps) => {
  return (
    <div>
        <h2>{props.name}</h2>
        <p>{props.price}</p>
        <span>{props.description}</span>
    </div>  
  )
}

export default ProductCard