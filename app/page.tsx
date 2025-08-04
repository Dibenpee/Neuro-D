import HeaderComponent from "@/components/header-component"
import FooterComponent from "@/components/footer-component"
import Image from "next/image"


export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-background">
        <HeaderComponent />
      </header>

      <main className="flex-1">
        <section className="relative w-full h-screen flex items-center justify-center py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Unlocking Potential
                  <br />
                  Embracing Differences
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  We believe in the unique strengths of neurodivergent individuals. Our mission is to create inclusive
                  spaces where everyone can thrive and reach their full potential.
                </p>
              </div>
            </div>
          </div>
          <div className="absolute left-10 top-[45%] transform -translate-y-1/2">
  <Image src="/bmage.png" alt="Decorative image" width={200} height={89} />
</div>


          {/* <div className="absolute right-10 top-1.23 transform -translate-y-1/2">
          <Image src="/brainimage.png" alt="Decorative image" width={200} height={80} />
          </div> */}
        </section>
      </main>

      <footer className="border-t bg-background">
        <FooterComponent />
      </footer>
    </div>
  );
}
