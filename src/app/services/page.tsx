"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Clock, Shield, Star, Phone, Mail, MapPin, CreditCard, Package, Crown, Headphones } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"

export default function ServicesPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    departureCity: '',
    destination: '',
    serviceType: '',
    additionalRequirements: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.serviceType) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Format data for Discord webhook
      const discordMessage = {
        embeds: [{
          title: "🛩️ New Service Request - Arcco Private Jets",
          color: 0x1e293b, // slate-800 color
          fields: [
            {
              name: "👤 Client Information",
              value: `**Name:** ${formData.firstName} ${formData.lastName}\n**Email:** ${formData.email}`,
              inline: false
            },
            {
              name: "🎯 Service Requested",
              value: `**Service Type:** ${formData.serviceType}`,
              inline: false
            }
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "Arcco Private Jets - Services"
          }
        }]
      }

      // Add flight details if provided
      if (formData.departureCity || formData.destination) {
        discordMessage.embeds[0].fields.push({
          name: "✈️ Flight Details",
          value: `**From:** ${formData.departureCity || 'Not specified'}\n**To:** ${formData.destination || 'Not specified'}`,
          inline: false
        })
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
          serviceType: '',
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
              <Link href="/services" className="text-slate-800 hover:text-slate-600 font-medium transition-colors border-b-2 border-slate-800">Services</Link>
              <Link href="/about" className="text-slate-800 hover:text-slate-600 font-medium transition-colors">About</Link>
              <Link href="/#contact" className="text-slate-800 hover:text-slate-600 font-medium transition-colors">Contact</Link>
              <Button onClick={() => document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })} className="bg-slate-800 hover:bg-slate-700 text-white transition-all hover:scale-[1.02]">Get a Quote</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              Premium Aviation Services
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Beyond First Class
              <br />
              <span className="bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent">
                Service Excellence
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Discover our comprehensive suite of luxury aviation services, designed to exceed every expectation and deliver unparalleled convenience.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Concierge Service */}
            <Link href="/services/concierge">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mr-4">
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800">Concierge Service</h3>
                      <p className="text-slate-600">White-glove assistance for every detail</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    Our dedicated concierge team handles every aspect of your journey. From restaurant reservations and hotel bookings to ground transportation and special arrangements, we ensure your travel experience is seamless from start to finish.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">24/7 personal assistance</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Restaurant & hotel reservations</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Ground transportation coordination</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Special event planning</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Jet Card Program */}
            <Link href="/services/jet-card">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mr-4">
                      <CreditCard className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800">Jet Card Program</h3>
                      <p className="text-slate-600">Prepaid luxury with guaranteed availability</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    Our exclusive Jet Card Program offers the ultimate in flexibility and convenience. Purchase flight hours in advance and enjoy guaranteed aircraft availability, fixed hourly rates, and priority booking with no long-term commitments.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Guaranteed aircraft availability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Fixed hourly rates</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">No long-term contracts</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Priority booking & support</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Cargo Services */}
            <Link href="/services/cargo">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mr-4">
                      <Package className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800">Cargo Services</h3>
                      <p className="text-slate-600">Secure transport for valuable cargo</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    When your cargo demands the highest level of security and speed, our specialized cargo services deliver. From artwork and antiques to urgent business materials, we provide secure, climate-controlled transport with real-time tracking.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Climate-controlled environment</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Real-time cargo tracking</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Secure handling protocols</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Expedited customs clearance</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* 24/7 Support */}
            <Link href="/services/support">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mr-4">
                      <Headphones className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800">24/7 Support</h3>
                      <p className="text-slate-600">Around-the-clock aviation expertise</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    Our dedicated support team is available 24/7 to assist with any request. Whether you need to modify your itinerary, handle last-minute changes, or require emergency assistance, our aviation experts are always ready to help.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">24/7 availability</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Experienced aviation specialists</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Instant itinerary modifications</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-slate-800 rounded-full mr-3"></div>
                      <span className="text-gray-600">Emergency assistance</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

          </div>
        </div>
      </section>

      {/* Enhanced Quote Form Section */}
      <section id="quote-form" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Request Premium Service
            </h2>
            <p className="text-lg text-gray-600">
              Tell us about your requirements and we'll craft the perfect solution for you
            </p>
          </div>

          <Card className="border-0 shadow-2xl">
            <CardContent className="p-12">
              {submitStatus === 'success' && (
                <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium text-lg">✅ Service request submitted successfully!</p>
                  <p className="text-green-600">Our team will contact you within 4 hours to discuss your requirements.</p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 font-medium text-lg">❌ Error submitting request</p>
                  <p className="text-red-600">Please try again or contact us directly at arikhudec@icloud.com</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-2">Service Type *</label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    required
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                  >
                    <option value="">Select a service</option>
                    <option value="Private Jet Charter">Private Jet Charter</option>
                    <option value="Concierge Service">Concierge Service</option>
                    <option value="Jet Card Program">Jet Card Program</option>
                    <option value="Cargo Services">Cargo Services</option>
                    <option value="24/7 Support">24/7 Support</option>
                    <option value="Multiple Services">Multiple Services</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Departure City</label>
                    <input
                      type="text"
                      name="departureCity"
                      value={formData.departureCity}
                      onChange={handleInputChange}
                      placeholder="Optional"
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Destination</label>
                    <input
                      type="text"
                      name="destination"
                      value={formData.destination}
                      onChange={handleInputChange}
                      placeholder="Optional"
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-2">Additional Requirements</label>
                  <textarea
                    name="additionalRequirements"
                    value={formData.additionalRequirements}
                    onChange={handleInputChange}
                    placeholder="Tell us about your specific needs, preferences, or special requirements..."
                    rows={5}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 text-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '✈️ Submitting Request...' : 'Submit Service Request'}
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                <p className="text-gray-600 mb-4">Prefer to speak directly?</p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-slate-800 mr-2" />
                    <span className="text-slate-800 font-medium">+421 911 777 555</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-slate-800 mr-2" />
                    <span className="text-slate-800 font-medium">arikhudec@icloud.com</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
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
