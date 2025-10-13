

import { Target, Users, Award, Zap } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To make event management accessible, efficient, and enjoyable for everyone.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Building connections and bringing people together through memorable experiences.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering professional-grade tools and exceptional service to our users.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Constantly evolving with the latest technology to serve you better.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="bg-gradient-primary ">EventFlow</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're on a mission to revolutionize how people discover, create, and manage events. 
              Our platform empowers organizers and attendees to create unforgettable experiences.
            </p>
          </div>

          {/* Story */}
          <div className="max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
              <p>
                EventFlow was born from a simple observation: event management shouldn't be complicated. 
                Whether you're organizing a small workshop or a large conference, you deserve tools that 
                are powerful yet easy to use.
              </p>
              <p>
                Since our launch, we've helped thousands of organizers create amazing events and connected 
                millions of attendees with experiences they love. From tech conferences to music festivals, 
                from corporate gatherings to community meetups, EventFlow is the platform of choice for 
                modern event management.
              </p>
              <p>
                Today, we continue to innovate and expand our features, always listening to our community 
                and staying true to our core values of simplicity, reliability, and excellence.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl border border-border hover:shadow-card transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-gradient-hero rounded-2xl p-12 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-primary-foreground">
                <p className="text-5xl font-bold mb-2">10K+</p>
                <p className="text-lg opacity-90">Events Created</p>
              </div>
              <div className="text-primary-foreground">
                <p className="text-5xl font-bold mb-2">500K+</p>
                <p className="text-lg opacity-90">Happy Attendees</p>
              </div>
              <div className="text-primary-foreground">
                <p className="text-5xl font-bold mb-2">50+</p>
                <p className="text-lg opacity-90">Countries Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
