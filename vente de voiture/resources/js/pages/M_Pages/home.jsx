
import { Head } from '@inertiajs/react';
import Layout from '@/layouts/M_Layouts/Layout';
import Hero from '../components/Hero';
import Cards from '../components/Cards';

function home({latest_cars}) {
  return (
    <>
    
      <Head  title="Home - CarsLibrary"/>
      <Layout>
        <Hero />
        <Cards latest_cars = {latest_cars}/>
        
      </Layout>
    
    </>
  )
}

export default home