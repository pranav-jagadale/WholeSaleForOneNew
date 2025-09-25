"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Contact = () => {
  // ✅ Lift search state here
  const [search, setSearch] = useState("");

  const contactInfo = [
    { icon: Mail, title: "Email Us", details: "support@wholesaleforone.com", description: "Send us an email anytime" },
    { icon: Phone, title: "Call Us", details: "+1 (555) 123-4567", description: "Mon-Fri, 9AM-6PM EST" },
    { icon: MapPin, title: "Visit Us", details: "123 Wholesale St, Business City, BC 12345", description: "Our main office location" },
    { icon: Clock, title: "Business Hours", details: "Mon-Fri: 9AM-6PM EST", description: "Weekend support available" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* ✅ Pass search state and setter */}
      <Header search={search} setSearch={setSearch} />
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="margin-top-section mb-5">
          <div className="flex flex-col items-center">
            <h1 className="page-title text-black text-2xl md:text-6xl font-normal mt-5 mb-2">
              Contact Us
            </h1>
            <div className="w-24 border-b-2 border-primary border-black"></div>
          </div>

          <div className="ornament-line text-center mb-4">
            <span></span>
            <i className="fas fa-gem text-xl md:text-2xl"></i>
            <span></span>
          </div>
          <p className="text-center text-muted-foreground mb-5 elegant-subtitle text-lg md:text-xl">
            We're Here to Help You Find Your Perfect Piece
          </p>
        </section>

        {/* Contact Form */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 ">
            <div className="max-w-2xl mx-auto ">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-normal text-center gradient-text">
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium mb-1">
                          First Name
                        </label>
                        <Input id="firstName" placeholder="Enter your first name" required />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium mb-1">
                          Last Name
                        </label>
                        <Input id="lastName" placeholder="Enter your last name" required />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-1">
                        Email Address
                      </label>
                      <Input id="email" type="email" placeholder="Enter your email" required />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-1">
                        Phone Number
                      </label>
                      <Input id="phone" type="tel" placeholder="Enter your phone number" />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium mb-1">
                        Subject
                      </label>
                      <Input id="subject" placeholder="What is this about?" required />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-1">
                        Message
                      </label>
                      <Textarea id="message" placeholder="Tell us more about your inquiry..." rows={5} required />
                    </div>

                    <Button type="submit" className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold py-3" size="lg">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 bg-muted">
          <div className="container mx-auto px-4 text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-normal relative inline-block">
              Also Available On
              <span className="block w-24 h-1 bg-primary mx-auto mt-2 rounded"></span>
            </h2>
          </div>
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="text-center hover:shadow-card hover:scale-105 transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="mb-3 flex justify-center">
                      <div className="p-3 bg-primary rounded-full">
                        <info.icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold mb-1 text-card-foreground">{info.title}</h3>
                    <p className="font-medium text-primary mb-1">{info.details}</p>
                    <p className="text-sm text-muted-foreground">{info.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
