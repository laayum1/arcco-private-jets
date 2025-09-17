"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Clock, Shield, Star, Phone, Mail, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function HomePage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    departureCity: '',
    destination: '',
    additionalRequirements: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const scrollToQuote = () => {
    const quoteSection = document.getElementById('quote-section')
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.departureCity || !formData.destination) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Format data for Discord webhook
      const discordMessage = {
        embeds: [{
          title: "🛩️ New Private Jet Quote Request",
          color: 0x1e293b, // slate-800 color
          fields: [
            {
              name: "👤 Client Information",
              value: `**Name:** ${formData.firstName} ${formData.lastName}\n**Email:** ${formData.email}`,
              inline: false
            },
            {
              name: "✈️ Flight Details",
              value: `**From:** ${formData.departureCity}\n**To:** ${formData.destination}`,
              inline: false
            }
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "Arcco Private Jets"
          }
        }]
      }

      // Add additional requirements if provided
      if (formData.additionalRequirements) {
        discordMessage.embeds[0].fields.push({
          name: "📝 Additional Requirements",
          value: formData.additionalRequirements,
          inline: false
        })
      }

      const response = await fetch('https://discord.com/api/webhooks/1417800519606337580/efqfkfcptcMyYPKqpyJTPZs29RZR45PB35Khz_d-OMCaVpktJs0S9m43ImAXPMcxwWaF', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(discordMessage)
      })

      if (response.ok) {
        setSubmitStatus('success')
        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          departureCity: '',
          destination: '',
          additionalRequirements: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }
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
              <Link href="/about" className="text-slate-800 hover:text-slate-600 font-medium transition-colors">About</Link>
              <a href="#contact" className="text-slate-800 hover:text-slate-600 font-medium transition-colors">Contact</a>
              <Button onClick={scrollToQuote} className="bg-slate-800 hover:bg-slate-700 text-white transition-all hover:scale-[1.02]">Get a Quote</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/images/7500-Header.jpg"
          alt="Private Jet Header"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-800/40 to-slate-800/40"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
            Premium Private Aviation
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            10,000ft Above
            <br />
            <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              First Class
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Experience unparalleled luxury and convenience with our exclusive fleet of private jets.
            Where your journey begins before you even take off.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white text-slate-800 hover:bg-gray-100 text-lg px-8 py-4 transition-all hover:scale-[1.02] shadow-lg">
              Explore Services
            </Button>
            <Button size="lg" variant="outline" onClick={scrollToQuote} className="text-slate-800 bg-white border-slate-800 hover:bg-gray-100 text-lg px-8 py-4 transition-all hover:scale-[1.02] shadow-lg">
              Get Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Excellence Above the Clouds
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every detail crafted for the discerning traveler who demands nothing but perfection
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 transition-transform hover:scale-105">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">On-Demand Availability</h3>
                <p className="text-gray-600">
                  Your schedule, your timeline. Aircraft ready within 4 hours notice,
                  because luxury shouldn't wait.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 transition-transform hover:scale-105">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Uncompromising Safety</h3>
                <p className="text-gray-600">
                  The highest safety standards with experienced pilots and
                  meticulously maintained aircraft.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 transition-transform hover:scale-105">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Bespoke Experience</h3>
                <p className="text-gray-600">
                  Personalized service tailored to your preferences,
                  from gourmet catering to ground transportation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fleet Showcase */}
      <section id="fleet" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Our Exceptional Fleet
            </h2>
            <p className="text-lg text-gray-600">
              Each aircraft in our collection represents the pinnacle of aviation excellence
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <Badge className="mb-4 bg-slate-800">Light Jets</Badge>
              <h3 className="text-3xl font-bold text-slate-800 mb-6">
                Intimate Luxury for Short Hauls
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Perfect for quick getaways and regional travel. Experience the convenience
                of private aviation with aircraft designed for 4-8 passengers, featuring
                premium interiors and cutting-edge technology.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                  Range: Up to 1,500 nautical miles
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                  Capacity: 4-8 passengers
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                  Fastest boarding and departure times
                </li>
              </ul>
            </div>
            <div className="h-96 rounded-lg shadow-2xl overflow-hidden relative">
              <Image
                src="/images/lightjet_2.jpg"
                alt="Light Jet Luxury Interior"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="h-96 rounded-lg shadow-2xl order-2 lg:order-1 overflow-hidden relative">
              <Image
                src="/images/heavy.webp"
                alt="Heavy Jet Luxury Interior"
                fill
                className="object-cover object-center"
              />
            </div>
            <div className="order-1 lg:order-2">
              <Badge className="mb-4 bg-slate-800">Heavy Jets</Badge>
              <h3 className="text-3xl font-bold text-slate-800 mb-6">
                Transcontinental Sophistication
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                For when you need to cross continents in absolute comfort. Our heavy jets
                feature spacious cabins, full galleys, and luxurious amenities that rival
                the finest hotels.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                  Range: Up to 6,000+ nautical miles
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                  Capacity: 8-16 passengers
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                  Full galley and luxury amenities
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Beyond First Class Service
            </h2>
            <p className="text-lg text-gray-600">
              Every journey is meticulously crafted to exceed your expectations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Concierge Services",
              "Gourmet Catering",
              "Ground Transportation",
              "24/7 Support"
            ].map((service, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform hover:scale-105">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">{service}</h3>
                  <p className="text-sm text-gray-600">
                    Premium service tailored to your every need
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div id="quote-section"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                Ready to Elevate Your Travel?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Contact our aviation specialists to plan your next journey.
                Available 24/7 to serve your travel needs.
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-slate-800 mr-3" />
                  <span className="text-gray-600">+421 911 777 555</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-slate-800 mr-3" />
                  <span className="text-gray-600">arikhudec@icloud.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-slate-800 mr-3" />
                  <span className="text-gray-600">Available Worldwide</span>
                </div>
              </div>
            </div>

            <Card className="border-0 shadow-2xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Request a Quote</h3>
                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-medium">✅ Quote request submitted successfully!</p>
                    <p className="text-green-600 text-sm">We'll contact you within 24 hours with your personalized quote.</p>
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 font-medium">❌ Error submitting request</p>
                    <p className="text-red-600 text-sm">Please try again or contact us directly.</p>
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="First Name *"
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Last Name *"
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address *"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="departureCity"
                      value={formData.departureCity}
                      onChange={handleInputChange}
                      placeholder="Departure City *"
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                    />
                    <input
                      type="text"
                      name="destination"
                      value={formData.destination}
                      onChange={handleInputChange}
                      placeholder="Destination *"
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                    />
                  </div>
                  <textarea
                    name="additionalRequirements"
                    value={formData.additionalRequirements}
                    onChange={handleInputChange}
                    placeholder="Additional Requirements (optional)"
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                  />
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? '✈️ Sending Request...' : 'Get Your Quote'}
                  </Button>
                </form>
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
