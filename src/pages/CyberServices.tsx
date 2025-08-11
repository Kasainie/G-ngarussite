import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Printer, Wifi, Monitor, FileText, Scan, Shield, Clock, CheckCircle } from "lucide-react";

const CyberServices = () => {
  const services = [
    {
      icon: Wifi,
      title: "Internet & Browsing",
      description: "High-speed internet access for research, email, and web browsing",
      features: ["Fast fiber connection", "Secure browsing", "24/7 availability", "Free WiFi zones"],
      pricing: "KSh 50 per hour"
    },
    {
      icon: Printer,
      title: "Printing & Photocopying",
      description: "Professional printing services in black & white and full color",
      features: ["A4 and A3 sizes", "High-quality prints", "Bulk discounts", "Same-day service"],
      pricing: "From KSh 5 per page"
    },
    {
      icon: Scan,
      title: "Scanning & Lamination",
      description: "Digital scanning and document lamination services",
      features: ["High-resolution scanning", "Multiple formats", "Document lamination", "Secure handling"],
      pricing: "KSh 20 per page"
    },
    {
      icon: FileText,
      title: "Typing & Document Creation",
      description: "Professional document creation, CV writing, and form filling",
      features: ["CV creation", "Letter writing", "Form filling", "Document formatting"],
      pricing: "KSh 100 per page"
    },
    {
      icon: Monitor,
      title: "Computer Rental",
      description: "Rent computers with full software suite for your projects",
      features: ["MS Office suite", "Internet access", "Printing included", "Technical support"],
      pricing: "KSh 80 per hour"
    },
    {
      icon: Shield,
      title: "Data Backup & Security",
      description: "Secure data backup and virus removal services",
      features: ["Data recovery", "Virus removal", "System optimization", "Secure storage"],
      pricing: "From KSh 200"
    }
  ];

  const pricingTable = [
    { service: "Black & White Printing (A4)", price: "KSh 5" },
    { service: "Color Printing (A4)", price: "KSh 15" },
    { service: "Black & White Printing (A3)", price: "KSh 10" },
    { service: "Color Printing (A3)", price: "KSh 25" },
    { service: "Photocopying (A4)", price: "KSh 3" },
    { service: "Scanning (per page)", price: "KSh 20" },
    { service: "Lamination (A4)", price: "KSh 30" },
    { service: "Internet (per hour)", price: "KSh 50" },
    { service: "Computer Rental (per hour)", price: "KSh 80" },
    { service: "Document Typing (per page)", price: "KSh 100" }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Cyber Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional digital services to meet all your document processing, internet, and computer needs. Quality service with competitive pricing.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow bg-card-gradient border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-professional rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t">
                    <Badge variant="secondary" className="text-lg font-semibold">
                      {service.pricing}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pricing Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Service Pricing</h2>
          <Card className="max-w-4xl mx-auto bg-card-gradient border-0">
            <CardHeader>
              <CardTitle className="text-center">Detailed Pricing Guide</CardTitle>
              <CardDescription className="text-center">
                Transparent pricing for all our services. Bulk discounts available for large orders.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pricingTable.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">{item.service}</span>
                    <Badge variant="outline" className="text-primary font-semibold">
                      {item.price}
                    </Badge>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-warm-light/10 rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Bulk discounts available for orders over 100 pages. Special rates for students and institutions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact for Services */}
        <div className="text-center bg-section-gradient rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Need a Custom Quote?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            For large projects, special requirements, or bulk orders, contact us for a personalized quote. 
            We're here to help with all your digital service needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <a href="/contact">Get a Quote</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="tel:+254123456789">Call Now: +254 123 456 789</a>
            </Button>
          </div>
        </div>

        {/* Business Hours */}
        <div className="mt-16 text-center">
          <Card className="max-w-md mx-auto bg-card-gradient border-0">
            <CardHeader>
              <CardTitle className="flex items-center justify-center">
                <Clock className="w-5 h-5 mr-2" />
                Business Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold">9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold text-muted-foreground">Closed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CyberServices;