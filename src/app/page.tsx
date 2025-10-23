import Image from "next/image";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="mb-16 flex flex-col items-center text-center">
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900">
              Welcome to My Modern Next.js Website
            </h1>
            <p className="mb-8 max-w-2xl text-xl text-gray-600">
              A beautiful, responsive website built with Next.js and Tailwind CSS.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg">Get Started</Button>
              <Button variant="outline" size="lg">Learn More</Button>
            </div>
          </section>
          
          {/* Features Section */}
          <section className="mb-16">
            <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
              Features
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="transition-all hover:shadow-md">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 rounded-full bg-blue-100 p-3">
                    <Image
                      src="/next.svg"
                      alt="Next.js"
                      width={32}
                      height={32}
                      className="dark:invert"
                    />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Next.js App Router</h3>
                  <p className="text-gray-600">
                    Built with the latest Next.js features including the App Router for better performance.
                  </p>
                </div>
              </Card>
              
              <Card className="transition-all hover:shadow-md">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 rounded-full bg-blue-100 p-3">
                    <Image
                      src="/vercel.svg"
                      alt="Tailwind"
                      width={32}
                      height={32}
                      className="dark:invert"
                    />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Tailwind CSS</h3>
                  <p className="text-gray-600">
                    Styled with Tailwind CSS for a modern, responsive design that's easy to customize.
                  </p>
                </div>
              </Card>
              
              <Card className="transition-all hover:shadow-md">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 rounded-full bg-blue-100 p-3">
                    <Image
                      src="/globe.svg"
                      alt="Components"
                      width={32}
                      height={32}
                      className="dark:invert"
                    />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Reusable Components</h3>
                  <p className="text-gray-600">
                    Built with reusable components for consistent design and faster development.
                  </p>
                </div>
              </Card>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
