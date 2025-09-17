"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Shield, Users, Award, Clock, Target, Phone, Mail, MapPin, Calendar, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="relative z-50 bg-white/95 backdrop-blur-sm border-b-2 border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2">
              <Plane className="h-8 w-8 text-slate-800" />
              <span className="text-2xl font-bold text-slate-800">Arcco</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/services" className="text-slate-800 hover:text-slate-600 font-medium transition-colors">Services</Link>
              <Link href="/about" className="text-slate-800 hover:text-slate-600 font-medium transition-colors border-b-2 border-slate-800">About</Link>
              <Link href="/#contact" className="text-slate-800 hover:text-slate-600 font-medium transition-colors">Contact</Link>
              <Link href="/services#quote-form">
                <Button className="bg-slate-800 hover:bg-slate-700 text-white transition-all hover:scale-[1.02]">Get a Quote</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              About Arcco Private Jets
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Redefining Private
              <br />
              <span className="bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent">
                Aviation Excellence
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Founded on the principles of safety, luxury, and uncompromising service, Arcco has been setting new standards in private aviation since 2022.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-slate-800 text-white">Our Story</Badge>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                Born from a Vision of Excellence
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-slate-800">Founded on April 7th, 2022</strong>, Arcco Private Jets emerged from a simple yet powerful vision: to revolutionize private aviation by combining unparalleled safety standards with luxury service that exceeds every expectation.
                </p>
                <p>
                  Our founding team, comprised of aviation industry veterans and luxury service experts, recognized that discerning travelers deserved more than just transportation—they deserved an experience that began the moment they decided to fly.
                </p>
                <p>
                  Today, Arcco stands as a testament to what happens when passion meets precision, where every flight is not just a journey, but a carefully orchestrated experience in luxury and safety.
                </p>
              </div>
              <div className="mt-8 flex items-center space-x-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-slate-800 mr-2" />
                  <span className="font-medium text-slate-800">Est. April 2022</span>
                </div>
                <div className="flex items-center">
                  <Target className="h-5 w-5 text-slate-800 mr-2" />
                  <span className="font-medium text-slate-800">Safety First</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Card className="border-0 shadow-2xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="h-96 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                    <div className="text-center">
                      <Plane className="h-20 w-20 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-600 font-medium">Arcco Aviation Excellence</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-slate-800 text-white">Safety Standards</Badge>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Uncompromising Safety Excellence
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              At Arcco, safety isn't just a priority—it's the foundation upon which every aspect of our operation is built. Our comprehensive safety program exceeds industry standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Certified Excellence</h3>
                <p className="text-gray-600">
                  All aircraft undergo rigorous maintenance protocols and safety inspections that exceed regulatory requirements.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Expert Pilots</h3>
                <p className="text-gray-600">
                  Our pilots undergo continuous training and have thousands of hours of flight experience in their respective aircraft types.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Industry Recognition</h3>
                <p className="text-gray-600">
                  Recognized for our commitment to safety excellence by leading aviation safety organizations and regulatory bodies.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-12">
              <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">
                Our Safety Commitments
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Rigorous Maintenance</h4>
                      <p className="text-gray-600">Preventive maintenance programs that exceed manufacturer recommendations</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Advanced Technology</h4>
                      <p className="text-gray-600">State-of-the-art avionics and weather monitoring systems</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Continuous Training</h4>
                      <p className="text-gray-600">Regular simulator training and emergency procedure drills</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Comprehensive Insurance</h4>
                      <p className="text-gray-600">Full coverage protecting passengers and assets</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Real-time Monitoring</h4>
                      <p className="text-gray-600">24/7 flight tracking and weather monitoring</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Emergency Preparedness</h4>
                      <p className="text-gray-600">Comprehensive emergency response protocols</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-slate-800 text-white">Contact Us</Badge>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-600">
              Our team is available 24/7 to assist with your aviation needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Phone</h3>
                <p className="text-gray-600 mb-2">24/7 Aviation Support</p>
                <p className="text-slate-800 font-medium text-lg">+421 911 777 555</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Email</h3>
                <p className="text-gray-600 mb-2">Direct Communication</p>
                <p className="text-slate-800 font-medium text-lg">arikhudec@icloud.com</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Coverage</h3>
                <p className="text-gray-600 mb-2">Global Operations</p>
                <p className="text-slate-800 font-medium text-lg">Available Worldwide</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-slate-800 text-white">Careers</Badge>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Join Our Elite Team
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              At Arcco, we're always looking for exceptional individuals who share our passion for aviation excellence and luxury service. Whether you're an experienced pilot, aviation professional, or service specialist, we'd love to hear from you.
            </p>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-12">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    What We Look For
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6 text-left">
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                        <span className="text-gray-600">Commitment to safety excellence</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                        <span className="text-gray-600">Passion for luxury service</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                        <span className="text-gray-600">Aviation industry experience</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                        <span className="text-gray-600">Professional excellence</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                        <span className="text-gray-600">Team collaboration skills</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                        <span className="text-gray-600">Attention to detail</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    Interested in Working with Us?
                  </h3>
                  <p className="text-lg text-gray-600 mb-8">
                    We'd love to hear from talented professionals who want to be part of our mission to redefine private aviation excellence.
                  </p>

                  <div className="space-y-4">
                    <p className="text-slate-800 font-medium">
                      Send your resume and cover letter to:
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                      <div className="flex items-center">
                        <Mail className="h-5 w-5 text-slate-800 mr-2" />
                        <span className="text-slate-800 font-medium text-lg">arikhudec@icloud.com</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-5 w-5 text-slate-800 mr-2" />
                        <span className="text-slate-800 font-medium text-lg">+421 911 777 555</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Plane className="h-6 w-6" />
                <span className="text-xl font-bold">Arcco</span>
              </div>
              <p className="text-slate-300">
                Redefining private aviation with unparalleled luxury and service.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-300">
                <li>Private Jet Charter</li>
                <li>Concierge Service</li>
                <li>Jet Card Programs</li>
                <li>Cargo Services</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Fleet</h4>
              <ul className="space-y-2 text-slate-300">
                <li>Light Jets</li>
                <li>Mid-Size Jets</li>
                <li>Heavy Jets</li>
                <li>Ultra Long Range</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-300">
                <li>About Us</li>
                <li>Safety Standards</li>
                <li>Contact</li>
                <li>Careers</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-300">
            <p>&copy; 2025 Arcco. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
