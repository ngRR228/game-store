import styles from "@/pages/catalog/ui/Catalog.module.css"
import ProductCard from "@/shared/ui/ProductCard"

export default function CatalogePage () {


    return(
        <>
        <h1>catalog</h1>

        <div className={styles.alignCards}>
    <ProductCard />

        </div>


        
        </>
    )
}