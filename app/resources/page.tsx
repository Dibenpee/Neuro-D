import Layout from "@/components/layout";
import emily from "@/public/Emily.jpg";
import james from "@/public/James.jpg";
import rachel from "@/public/Rachel.jpg";
import alex from "@/public/Alex.jpg";
import Image from "next/image";

export default function Resources() {
  return (
    <Layout>
      <section className="w-full py-12 md:py-20 lg:py-24 text-center">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl text-center">
              Discover ways to connect with professionals, organizations, and individuals supporting neurodivergence.
            </h1>
          </div>
        </div>
                 <div className="absolute left-3 top-[55%] transform -translate-y-1/2">
          <Image src="/bmage.png" alt="Decorative image" width={200} height={89} />
        </div>
      </section>
      
      <section className="w-full py-12 md:py-20 lg:py-24 bg-muted">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {/* Dr. Emily Carter */}
            <div className="p-6 bg-white rounded-lg shadow text-center">
            <div className="flex items-center justify-center p-4">
            <div className="w-[250px] h-[300px] overflow-hidden rounded-lg">

      <Image src={emily} alt="Emily" width={250} height={300} />
      </div>
    </div>
              <h2 className="text-xl font-bold">Dr. Emily Carter</h2>
              <p className="text-muted-foreground text-sm">Ph.D. in Clinical Psychology - ADHD and Autism specialist</p>
              <p>Email: dr.carter@neuroclinic.com</p>
              <p>Phone: (123) 456-7890</p>
              <p>Address: 123 Neurodivergent St, City, Country</p>
            </div>


            <div className="p-6 bg-white rounded-lg shadow text-center">
            <div className="flex items-center justify-center p-4">
            <div className="w-[250px] h-[300px] overflow-hidden rounded-lg">

      <Image src={james} alt="james" width={250} height={300} /></div>
    </div>
              <h2 className="text-xl font-bold">Dr. James Holloway</h2>
              <p className="text-muted-foreground text-sm">Ed.D. in Special Education - Education Consultant</p>
              <p>Email: dr.holloway@educonsult.com</p>
              <p>Phone: (987) 654-3210</p>
              <p>Address: 456 Inclusive Way, City, Country</p>
            </div>

            <div className="p-6 bg-white rounded-lg shadow text-center">
            <div className="flex items-center justify-center p-4">
            <div className="w-[250px] h-[300px] overflow-hidden rounded-lg">

      <Image src={rachel} alt="rachel" width={250} height={300} /></div>
    </div>
              <h2 className="text-xl font-bold">Dr. Rachel Kim</h2>
              <p className="text-muted-foreground text-sm">Neuroscientist, Ph.D.</p>
              <p>Email: dr.kim@neurosummit.com</p>
              <p>Phone: (555) 987-6543</p>
              <p>Address: 789 Brain Research Ave, City, Country</p>
            </div>

            <div className="p-6 bg-white rounded-lg shadow text-center">
            <div className="flex items-center justify-center p-4">
            <div className="w-[250px] h-[300px] overflow-hidden rounded-lg">

      <Image src={alex} alt="alex" width={250} height={300} /></div>
    </div>
              <h2 className="text-xl font-bold">Dr. Alex Monroe</h2>
              <p className="text-muted-foreground text-sm">Psychotherapist, M.S.</p>
              <p>Email: dr.monroe@brightpath.com</p>
              <p>Phone: (321) 555-6789</p>
              <p>Address: 101 Therapy Lane, City, Country</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
