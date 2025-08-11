import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Monitor, Printer, Wifi, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Home = () => {
  const featuredBooks = [
    {
      id: 1,
      title: "Business Strategy Guide",
      author: "John Smith",
      price: "KSh 1,200",
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "Digital Marketing Essentials",
      author: "Sarah Johnson",
      price: "KSh 1,500",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Financial Management",
      author: "Mike Wilson",
      price: "KSh 1,800",
      image: "/placeholder.svg"
    }
  ];

  const cyberServices = [
    {
      icon: Printer,
      title: "Printing & Photocopying",
      description: "High-quality black & white and color printing services"
    },
    {
      icon: Wifi,
      title: "Internet Access",
      description: "High-speed internet browsing and research facilities"
    },
    {
      icon: Monitor,
      title: "Computer Rental",
      description: "Rent computers for document creation and online tasks"
    }
  ];

  const testimonials = [
    {
      name: "Mary Wanjiku",
      text: "Excellent service! Found the perfect textbooks and got my documents printed quickly.",
      rating: 5
    },
    {
      name: "James Ochieng",
      text: "Very professional cyber services. Fast internet and helpful staff.",
      rating: 5
    },
    {
      name: "Grace Mutua",
      text: "Great selection of books and very affordable printing rates.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 to-professional/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Your Gateway to{" "}
                <span className="text-primary">Knowledge</span> and{" "}
                <span className="text-professional">Connectivity</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Ngarus Ventures Limited offers a wide selection of books and reliable cyber services all in one place. Empowering our community through knowledge and technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-gradient-to-r from-primary to-professional hover:shadow-lg transition-all">
                  <Link to="/bookshop">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Explore Our Bookshop
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-primary text-primary hover:bg-primary/10">
                  <Link to="/cyber-services">
                    <Monitor className="w-5 h-5 mr-2" />
                    Discover Cyber Services
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={heroImage}
                  alt="Books and technology workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-warm to-warm-light rounded-2xl opacity-80"></div>
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-primary to-professional rounded-xl opacity-70"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-16 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Featured Books</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our latest arrivals and bestsellers across various categories
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBooks.map((book) => (
              <Card key={book.id} className="hover:shadow-lg transition-shadow bg-card-gradient border-0">
                <CardHeader className="p-0">
                  <div className="aspect-[3/4] bg-muted rounded-t-lg flex items-center justify-center">
                    <BookOpen className="w-16 h-16 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-lg font-semibold mb-2">{book.title}</CardTitle>
                  <CardDescription className="text-muted-foreground mb-3">by {book.author}</CardDescription>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-primary">{book.price}</span>
                    <Button size="sm" variant="outline">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link to="/bookshop">View All Books</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Cyber Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Cyber Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional digital services to meet all your document and connectivity needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cyberServices.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-card-gradient border-0">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-professional rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <service.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" asChild>
              <Link to="/cyber-services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">What Our Customers Say</h2>
            <p className="text-muted-foreground">Trusted by our community for quality service</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card-gradient border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-warm fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-professional rounded-full flex items-center justify-center mr-3">
                      <Users className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <span className="font-semibold">{testimonial.name}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;