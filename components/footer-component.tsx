import Link from "next/link";

export default function FooterComponent() {
  return (
    <div className="w-full flex items-center justify-center bg-muted py-10">
      <div className="container flex flex-col items-center text-center gap-6">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between w-full">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="font-bold text-xl">
              NeuroD
            </Link>
            <p className="text-sm text-muted-foreground">
              Embracing neurodiversity, empowering individuals.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-start gap-6 md:flex-row md:gap-12">
            <div className="space-y-2">
              <h4 className="font-medium">Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="transition-colors hover:text-primary">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-primary">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-primary">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/connect/resources" className="transition-colors hover:text-primary">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/connect/chat" className="transition-colors hover:text-primary">
                    chat
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t w-full py-6">
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
            <p className="text-center text-sm text-muted-foreground md:text-left">
              &copy; {new Date().getFullYear()} Neurodiverse. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
