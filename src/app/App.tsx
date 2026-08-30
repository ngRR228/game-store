import {  Routes, Route } from "react-router-dom";
import Header from "@/widgets/header/ui/Header"
import Footer from "@/widgets/footer/ui/Footer"
import HomePage from "../pages/home/ui/HomePage"
import CatalogPage from "@/pages/catalog/ui/CatalogPage"
import ProfilePage from "@/pages/profile/ui/ProfilePage"
import styles from "@/app/App.module.css"
import BalancePage from "@/pages/balance/BalancePage";
import CartPage from "@/pages/Cart/CartPage";


function App() {

  return (
    <>

    <div className={styles.app}>
    <div className={styles.header}>
    <Header/>
      </div> 
     <main className={styles.main}>

     <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/catalog" element={<CatalogPage/>} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/balance" element={<BalancePage/>} />
      <Route path="/cart" element={<CartPage/>} />
     </Routes>

     </main>
     <Footer />
     </div>

    </>
  )
}

export default App
