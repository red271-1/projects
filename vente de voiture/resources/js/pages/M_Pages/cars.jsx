import {Head, Link} from "@inertiajs/react"
import  Layout from "../../layouts/M_Layouts/Layout"
import Cards from "../components/Cards"
import AllCars from "../components/AllCars"


function cars({cars,categories,activeCategory}) {
  return (
    <>
        <Head title="Cars - CarsLibrary"/>

        <Layout>
          <AllCars cars ={cars} categories = {categories} activeCategory={activeCategory}/>
            

        </Layout>
    
    </>
    
  )
}

export default cars