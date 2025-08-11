import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Target, Eye, Users, Award, Heart } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every service we provide, ensuring quality and reliability."
    },
    {
      icon: Heart,
      title: "Community Focus",
      description: "Our community is at the heart of everything we do. We're here to serve and empower."
    },
    {
      icon: Users,
      title: "Customer Service",
      description: "Exceptional customer service is our priority. Your satisfaction is our success."
    },
    {
      icon: Award,
      title: "Integrity",
      description: "We operate with honesty, transparency, and ethical business practices."
    }
  ];

  const teamMembers = [
    {
      name: "Emmanuel Lenakula",
      role: "Founder & Managing Director",
      description: "With over 10 years in business management, Sarah leads our vision of community empowerment through knowledge and technology."
    },
    {
      name: "Michael Odhiambo",
      role: "Operations Manager",
      description: "Michael oversees our daily operations, ensuring smooth service delivery and customer satisfaction."
    },
    {
      name: "Grace Wanjiru",
      role: "Bookshop Coordinator",
      description: "Grace manages our book inventory and helps customers find the perfect books for their needs."
    },
    {
      name: "David Mwangi",
      role: "Cyber Services Specialist",
      description: "David handles all our technical services, from printing to computer rentals and technical support."
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">About Ngarus Ventures</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn about our story, mission, and the dedicated team behind your trusted knowledge and connectivity partner.
          </p>
        </div>

        {/* Our Story */}
        <section className="mb-16">
          <Card className="bg-card-gradient border-0">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-professional rounded-2xl flex items-center justify-center mb-6">
                    <Building2 className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">Our Story</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Founded in 2023, Ngarus Ventures Limited began as a small bookshop with a vision to make quality books accessible to our community. Over the years, we've evolved to include comprehensive cyber services, becoming a one-stop destination for knowledge and digital solutions.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our journey has been driven by a simple belief: that access to knowledge and technology can transform lives and communities. Today, we proudly serve hundreds of customers daily, from students and professionals to small businesses and entrepreneurs.
                  </p>
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-primary/10 rounded-xl">
                      <div className="text-2xl font-bold text-primary">6+</div>
                      <div className="text-sm text-muted-foreground">Years in Business</div>
                    </div>
                    <div className="text-center p-4 bg-professional/10 rounded-xl">
                      <div className="text-2xl font-bold text-professional">5000+</div>
                      <div className="text-sm text-muted-foreground">Books Available</div>
                    </div>
                    <div className="text-center p-4 bg-warm/10 rounded-xl">
                      <div className="text-2xl font-bold text-warm">1000+</div>
                      <div className="text-sm text-muted-foreground">Happy Customers</div>
                    </div>
                    <div className="text-center p-4 bg-accent rounded-xl">
                      <div className="text-2xl font-bold text-accent-foreground">15+</div>
                      <div className="text-sm text-muted-foreground">Services Offered</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-card-gradient border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-professional rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To provide accessible, quality books and reliable digital services that empower our community to learn, grow, and succeed. We bridge the gap between traditional knowledge and modern technology.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card-gradient border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-warm to-warm-light rounded-xl flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading knowledge and connectivity hub in our region, where every individual and business can access the resources they need to thrive in the digital age.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-card-gradient border-0">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-professional rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Our Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="bg-card-gradient border-0">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-professional rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                      <p className="text-primary font-medium mb-3">{member.role}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center bg-section-gradient rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Whether you're looking for books or need our cyber services, we're here to help. 
            Visit us today or get in touch to learn more about how we can serve you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <a href="/contact">Contact Us</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/bookshop">Visit Our Bookshop</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
