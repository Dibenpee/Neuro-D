import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Awareness() {
  return (
    <Layout>
      {/* Understanding Neurodiversity Section */}
      <section className="w-full py-12 md:py-20 lg:py-24 flex justify-center">
        <div className="container px-4 md:px-6 text-center max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Understanding Neurodiversity
          </h1>
          <p className="text-muted-foreground text-base md:text-lg mt-4">
            Learn about different types of neurodivergence and how to support neurodivergent individuals.
          </p>
        </div>
                 <div className="absolute left-10 top-[55%] transform -translate-y-1/2">
          <Image src="/bmage.png" alt="Decorative image" width={200} height={89} />
        </div>
      </section>

      {/* Neurodiversity Info Section */}
      <section className="w-full py-12 md:py-20 lg:py-24 bg-muted flex justify-center">
        <div className="container px-4 md:px-6 max-w-4xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {/* ADHD Understanding */}
            <div className="p-6 bg-white rounded-lg shadow text-center">
              <h2 className="text-lg font-semibold flex items-center justify-center gap-2">
                <span role="img" aria-label="blue circle"></span> ADHD Understanding
              </h2>
              <ul className="mt-2 text-muted-foreground text-sm text-left">
                <li>• Difficulty with focus and attention regulation</li>
                <li>• Hyperactivity and impulsivity challenges</li>
                <li>• Executive function differences</li>
                <li>• Strategies for better organization</li>
              </ul>
            </div>

            {/* Dyslexia Insights */}
            <div className="p-6 bg-white rounded-lg shadow text-center">
              <h2 className="text-lg font-semibold flex items-center justify-center gap-2">
                <span role="img" aria-label="blue book"></span> Dyslexia Insights
              </h2>
              <ul className="mt-2 text-muted-foreground text-sm text-left">
                <li>• Reading and writing challenges</li>
                <li>• Processing speed variations</li>
                <li>• Visual processing differences</li>
                <li>• Effective learning techniques</li>
              </ul>
            </div>

            {/* Autism Awareness */}
            <div className="p-6 bg-white rounded-lg shadow text-center">
              <h2 className="text-lg font-semibold flex items-center justify-center gap-2">
                <span role="img" aria-label="blue heart"></span> Autism Awareness
              </h2>
              <ul className="mt-2 text-muted-foreground text-sm text-left">
                <li>• Lack of eye contact</li>
                <li>• Doing something over and over</li>
                <li>• Talking in a robotic voice</li>
                <li>• Not responding or listening to other people</li>
              </ul>
            </div>

            {/* Down Syndrome */}
            <div className="p-6 bg-white rounded-lg shadow text-center">
              <h2 className="text-lg font-semibold flex items-center justify-center gap-2">
                <span role="img" aria-label="warning sign"></span> Down Syndrome
              </h2>
              <ul className="mt-2 text-muted-foreground text-sm text-left">
                <li>• Small ears, head, mouth and excess skin at the back of the neck</li>
                <li>• Slow Learning</li>
                <li>• Impulsive Behaviour</li>
                <li>• Delayed language and speech development</li>
                <li>• Usually shorter than other people</li>
              </ul>
            </div>

            
            {/* Schizophernia */}
            <div className="p-6 bg-white rounded-lg shadow text-center">
              <h2 className="text-lg font-semibold flex items-center justify-center gap-2">
                <span role="img" aria-label="warning sign"></span> Schizophernia
              </h2>
              <ul className="mt-2 text-muted-foreground text-sm text-left">
                <li>• Unusual or extremely slowed movements</li>
                <li>• Disorganized speaking</li>
                <li>• Hallucinations, hearing voices or strange sounds</li>
                <li>• Isolating  Behaviour</li>
                <li>• Hard to concentrate</li>
              </ul>
            </div>

                        {/* Tourette Syndrome */}
                        <div className="p-6 bg-white rounded-lg shadow text-center">
              <h2 className="text-lg font-semibold flex items-center justify-center gap-2">
                <span role="img" aria-label="warning sign"></span> Tourette Syndrome
              </h2>
              <ul className="mt-2 text-muted-foreground text-sm text-left">
                <li>• Repeating certain words or phrases</li>
                <li>• Arm jerking, eye blinking, jaw movements</li>
                <li>• Learning disabilities such as dyslexia</li>
                <li>• 
                Clearing your throat</li>
                <li>• Touching objects and other people</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
