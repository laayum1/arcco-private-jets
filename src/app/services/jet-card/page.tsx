"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, CreditCard, Clock, DollarSign, CheckCircle, Phone, Mail, Shield, Star, Calendar, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function JetCardPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    cardType: '',
    annualFlightHours: '',
    details: ''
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

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.cardType) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const discordMessage = {
        embeds: [{
          title: "💳 New Jet Card Program Request - Arcco",
          color: 0x1e293b,
          fields: [
            {
              name: "👤 Client Information",
              value: `**Name:** ${formData.firstName} ${formData.lastName}\n**Email:** ${formData.email}\n**Phone:** ${formData.phone || 'Not provided'}`,
              inline: false
            },
            {
              name: "✈️ Jet Card Details",
              value: `**Card Type:** ${formData.cardType}\n**Annual Flight Hours:** ${formData.annualFlightHours || 'To be discussed'}`,
              inline: false
            }
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "Arcco Private Jets - Jet Card Program"
          }
        }]
      }

      if (formData.details) {
        discordMessage.embeds[0].fields.push({
          name: "📝 Additional Details",
          value: formData.details,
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
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          cardType: '',
          annualFlightHours: '',
          details: ''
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
              <Link href="/#contact" className="text-slate-800 hover:text-slate-600 font-medium transition-colors">Contact</Link>
              <Button onClick={() => document.getElementById('jetcard-form')?.scrollIntoView({ behavior: 'smooth' })} className="bg-slate-800 hover:bg-slate-700 text-white transition-all hover:scale-[1.02]">Get Jet Card</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              Jet Card Program
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Prepaid Luxury
              <br />
              <span className="bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent">
                On-Demand
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Experience the ultimate in private aviation flexibility with our exclusive Jet Card Program. Guaranteed availability, fixed rates, and priority access to our premium fleet.
            </p>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-slate-800 text-white">How It Works</Badge>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                Simplicity Meets Luxury
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Our <strong className="text-slate-800">Jet Card Program</strong> is designed for frequent travelers who value consistency, convenience, and guaranteed access to premium private aviation.
                </p>
                <p>
                  Purchase flight hours in advance at locked-in rates and enjoy guaranteed aircraft availability with as little as 8 hours notice. No long-term contracts, no membership fees—just pure aviation luxury whenever you need it.
                </p>
                <p>
                  Each card comes with dedicated support, priority booking, and access to our entire fleet of meticulously maintained aircraft.
                </p>
              </div>
            </div>
            <div className="relative">
              <Card className="border-0 shadow-2xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="h-96 bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center">
                    <div className="text-center">
                      <CreditCard className="h-20 w-20 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-600 font-medium">Jet Card Program</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Jet Card Tiers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Choose Your Jet Card
            </h2>
            <p className="text-lg text-gray-600">
              Select the perfect card based on your travel needs and preferences
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Silver Card */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 relative">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <Badge className="mb-4 bg-gray-400 text-white">Silver Card</Badge>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">Light Jets</h3>
                  <p className="text-gray-600">Perfect for regional travel</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">25-hour minimum purchase</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">8-hour notice required</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">Light jet fleet access</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">Fixed hourly rates</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">2-year expiration</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-4">Starting from</p>
                  <p className="text-3xl font-bold text-slate-800">Contact for Pricing</p>
                </div>
              </CardContent>
            </Card>

            {/* Gold Card */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 relative border-2 border-yellow-400">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-yellow-500 text-white px-4 py-1">Most Popular</Badge>
              </div>
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <Badge className="mb-4 bg-yellow-500 text-white">Gold Card</Badge>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">Mid-Size Jets</h3>
                  <p className="text-gray-600">Ideal for business travel</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">50-hour minimum purchase</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">4-hour notice required</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">Light & mid-size fleet access</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">Fixed hourly rates</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">3-year expiration</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">Priority booking</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-4">Starting from</p>
                  <p className="text-3xl font-bold text-slate-800">Contact for Pricing</p>
                </div>
              </CardContent>
            </Card>

            {/* Platinum Card */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 relative">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <Badge className="mb-4 bg-slate-800 text-white">Platinum Card</Badge>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">Heavy Jets</h3>
                  <p className="text-gray-600">Ultimate luxury experience</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">100-hour minimum purchase</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">4-hour notice required</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">Full fleet access</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">Fixed hourly rates</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">5-year expiration</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-gray-600">Priority booking & concierge</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-4">Starting from</p>
                  <p className="text-3xl font-bold text-slate-800">Contact for Pricing</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Jet Card Benefits
            </h2>
            <p className="text-lg text-gray-600">
              Experience the advantages of our premium jet card program
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Guaranteed Availability</h3>
                <p className="text-gray-600">
                  Aircraft guaranteed with advance notice, even during peak travel times.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <DollarSign className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Fixed Hourly Rates</h3>
                <p className="text-gray-600">
                  Lock in your rates and avoid market fluctuations and peak pricing.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Quick Booking</h3>
                <p className="text-gray-600">
                  Streamlined booking process with priority access to our fleet.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Dedicated Support</h3>
                <p className="text-gray-600">
                  Personal account manager and 24/7 support for all your needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Get Jet Card Form */}
      <section id="jetcard-form" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Get Your Jet Card
            </h2>
            <p className="text-lg text-gray-600">
              Start your journey with the ultimate in private aviation convenience
            </p>
          </div>

          <Card className="border-0 shadow-2xl">
            <CardContent className="p-12">
              {submitStatus === 'success' && (
                <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium text-lg">✅ Jet Card request submitted successfully!</p>
                  <p className="text-green-600">Our team will contact you within 24 hours with your personalized jet card proposal.</p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 font-medium text-lg">❌ Error submitting request</p>
                  <p className="text-red-600">Please try again or contact us directly.</p>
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

                <div className="grid md:grid-cols-2 gap-6">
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
                    <label className="block text-sm font-medium text-slate-800 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Jet Card Type *</label>
                    <select
                      name="cardType"
                      value={formData.cardType}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    >
                      <option value="">Select a card type</option>
                      <option value="Silver Card (Light Jets)">Silver Card (Light Jets)</option>
                      <option value="Gold Card (Mid-Size Jets)">Gold Card (Mid-Size Jets)</option>
                      <option value="Platinum Card (Heavy Jets)">Platinum Card (Heavy Jets)</option>
                      <option value="Custom Solution">Custom Solution</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Annual Flight Hours</label>
                    <select
                      name="annualFlightHours"
                      value={formData.annualFlightHours}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    >
                      <option value="">Select estimated hours</option>
                      <option value="25-50 hours">25-50 hours</option>
                      <option value="50-100 hours">50-100 hours</option>
                      <option value="100-200 hours">100-200 hours</option>
                      <option value="200+ hours">200+ hours</option>
                      <option value="To be determined">To be determined</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-2">Additional Details</label>
                  <textarea
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Tell us about your travel patterns, preferred destinations, special requirements, or any questions you have about our jet card program..."
                    rows={5}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 text-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '💳 Processing Request...' : 'Request Jet Card Information'}
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                <p className="text-gray-600 mb-4">Have questions about our jet card program?</p>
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
                <li><Link href="/services/concierge" className="hover:text-white">Concierge Service</Link></li>
                <li><Link href="/services/jet-card" className="hover:text-white">Jet Card Programs</Link></li>
                <li><Link href="/services/cargo" className="hover:text-white">Cargo Services</Link></li>
                <li><Link href="/services/support" className="hover:text-white">24/7 Support</Link></li>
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
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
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
