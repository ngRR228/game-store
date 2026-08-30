import spiderMan from "@/assets/game-images/spiderMan.png"
import ButtonBuy from "@/shared/ui/buttonBuy/ButtonBuy"
import products from "@/shared/ui/ProductCard/data/products"
import styles from "@/shared/ui/ProductCard/ProductCard.module.css"

export default function ProductCard () {


    return(
        <>
       
        {products.map((product) => (
            <ul key={product.id}>
                <li > 

                    {/* <p>{product.id}</p> */}

                    <div className={styles.cards}>
            <div className={styles.card}>
        <p>{product.name}<span>{product.price}$</span></p>
        <img src={product.img} alt="" />
        <ButtonBuy id={product.id} name={product.name} price={product.price} img={product.img}/>
            </div>
                </div>
            
            </li>
            </ul>
        ))}



        
        </>
    )
}