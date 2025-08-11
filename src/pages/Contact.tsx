import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["123 Business Street", "City Center, Nairobi", "Kenya"]
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+254 123 456 789", "+254 987 654 321"]
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@ngarusventures.com", "support@ngarusventures.com"]
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon-Fri: 8:00 AM - 6:00 PM", "Sat: 9:00 AM - 4:00 PM", "Sun: Closed"]
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get in touch with us for any inquiries about our books, cyber services, or general questions. We're here to help!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card className="bg-card-gradient border-0">
              <CardHeader>
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Your first name" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Your last name" />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="your@email.com" />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+254 123 456 789" />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="What can we help you with?" />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us more about your inquiry..."
                      rows={5}
                    />
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-card-gradient border-0">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-professional rounded-xl flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-muted-foreground">{detail}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Quick Contact Buttons */}
            <div className="space-y-3">
              <Button size="lg" variant="outline" className="w-full justify-start">
                <Phone className="w-5 h-5 mr-3" />
                Call Now: +254 123 456 789
              </Button>
              <Button size="lg" variant="outline" className="w-full justify-start">
                <Mail className="w-5 h-5 mr-3" />
                Email: info@ngarusventures.com
              </Button>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <Card className="bg-card-gradient border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Find Us Here</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground max-w-md">
                    Google Maps integration would be embedded here showing our exact location at 123 Business Street, City Center, Nairobi.
                  </p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline" size="lg">
                  <MapPin className="w-5 h-5 mr-2" />
                  Get Directions
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card-gradient border-0">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">What are your operating hours?</h3>
                <p className="text-muted-foreground text-sm">
                  We're open Monday to Friday from 8:00 AM to 6:00 PM, and Saturdays from 9:00 AM to 4:00 PM. We're closed on Sundays.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card-gradient border-0">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Do you offer bulk discounts?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes! We offer special rates for bulk printing orders over 100 pages, and discounts for students and educational institutions.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card-gradient border-0">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Can you order books not in stock?</h3>
                <p className="text-muted-foreground text-sm">
                  Absolutely! If we don't have a book you need, we can order it for you. Just let us know the title and we'll get it within 3-5 business days.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card-gradient border-0">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Do you provide technical support?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes, our cyber services include basic technical support for computer rentals and assistance with document creation and formatting.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;