import { Form } from "@inertiajs/react";
import Layout from "@/layouts/M_Layouts/Layout";

const Contact = () => (
  <Layout>
    <section className="px-[10%] py-8 bg-linear-to-b from-white to-light ">

      <h1 className="text-center text-3xl text-real font-bold my-2">Contact</h1>
      <Form action="/contact" method="post" transform={(data) => ({ ...data, source: "here" })} className="border-4 border-light shadow-2xl  w-full px-4  py-8 rounded-md flex flex-col justify-between min-h-[55vh]">

        {({ wasSuccessful }) => (

          <>

            {wasSuccessful &&
              <p className="text-4xl text-green-900 transform-3d translatey-[100%]"> success </p>
            }

            <label htmlFor="name">Name</label>
            <input type="text" name="name" id="name" className="border-real rounded-md p-2  my-4 mx-2" />

            <label htmlFor="email">Email</label>
            <input type="email" name="email" id="email" className="border-real rounded-md p-2  my-4 mx-2" />

            <button type="submit" className="bg-real border-black text-white px-1 py-2 rounded-lg hover:opacity-[0.8] my-4 mx-2">Send</button>

          </>

        )}
        
      </Form>
    </section>
  </Layout>

);

export default Contact 