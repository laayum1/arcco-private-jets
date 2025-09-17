"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Headphones, Clock, Phone, Mail, CheckCircle, Shield, Users, Zap, Globe, MessageCircle, AlertTriangle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function SupportPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    supportType: '',
    urgency: '',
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

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.supportType) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const discordMessage = {
        embeds: [{
          title: "🎧 New 24/7 Support Request - Arcco",
          color: formData.urgency === 'Emergency' ? 0xff0000 : 0x1e293b,
          fields: [
            {
              name: "👤 Client Information",
              value: `**Name:** ${formData.firstName} ${formData.lastName}\n**Email:** ${formData.email}\n**Phone:** ${formData.phone || 'Not provided'}`,
              inline: false
            },
            {
              name: "🎯 Support Request",
              value: `**Type:** ${formData.supportType}\n**Urgency:** ${formData.urgency || 'Standard'}`,
              inline: false
            }
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "Arcco Private Jets - 24/7 Support"
          }
        }]
      }

      if (formData.details) {
        discordMessage.embeds[0].fields.push({
          name: "📝 Details",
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
          supportType: '',
          urgency: '',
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
              <Button onClick={() => document.getElementById('support-form')?.scrollIntoView({ behavior: 'smooth' })} className="bg-slate-800 hover:bg-slate-700 text-white transition-all hover:scale-[1.02]">Get Support</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              24/7 Aviation Support
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Around-the-Clock
              <br />
              <span className="bg-gradient-to-r from-green-200 to-white bg-clip-text text-transparent">
                Aviation Excellence
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Our dedicated support team never sleeps. Whether you need assistance with flight planning, itinerary changes, or emergency support, we're here for you 24 hours a day, 365 days a year.
            </p>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-slate-800 text-white">Always Available</Badge>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                Your Aviation Experts, Always Ready
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-slate-800">Never worry about time zones again.</strong> Our 24/7 support team consists of experienced aviation professionals ready to assist you at any hour, anywhere in the world.
                </p>
                <p>
                  From last-minute itinerary changes to weather-related adjustments, from urgent medical flights to routine assistance, our team has the expertise and authority to make real-time decisions that keep your travel seamless.
                </p>
                <p>
                  With direct access to our operations center, flight coordinators, and maintenance teams, we ensure rapid response times and professional solutions to any situation that may arise.
                </p>
              </div>
            </div>
            <div className="relative">
              <Card className="border-0 shadow-2xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="h-96 bg-gradient-to-br from-green-100 to-slate-100 flex items-center justify-center">
                    <div className="text-center">
                      <Headphones className="h-20 w-20 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-600 font-medium">24/7 Aviation Support</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Support Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Comprehensive Support Services
            </h2>
            <p className="text-lg text-gray-600">
              Our support team handles every aspect of your private aviation experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Flight Coordination</h3>
                <p className="text-gray-600">
                  Real-time flight planning, scheduling changes, and coordination with airports worldwide.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertTriangle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Emergency Response</h3>
                <p className="text-gray-600">
                  Immediate assistance for urgent situations, medical emergencies, and critical travel needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Itinerary Changes</h3>
                <p className="text-gray-600">
                  Instant modifications to your travel plans with real-time rebooking and coordination.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Global Operations</h3>
                <p className="text-gray-600">
                  Worldwide support coverage with local knowledge and international aviation expertise.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              The Arcco Support Advantage
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                  Instant Response
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Sub-5 Minute Response</h4>
                      <p className="text-gray-600">Guaranteed response within 5 minutes, 24/7</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Direct Access</h4>
                      <p className="text-gray-600">No call centers - speak directly with aviation experts</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Real-time Solutions</h4>
                      <p className="text-gray-600">Immediate problem resolution and alternatives</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                  Expert Team
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Aviation Professionals</h4>
                      <p className="text-gray-600">Licensed pilots and aviation industry veterans</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Multi-language Support</h4>
                      <p className="text-gray-600">Support available in major world languages</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Decision Authority</h4>
                      <p className="text-gray-600">Empowered to make immediate operational decisions</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                  Global Coverage
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Worldwide Network</h4>
                      <p className="text-gray-600">Support coverage in every major aviation market</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Local Expertise</h4>
                      <p className="text-gray-600">Knowledge of local regulations and procedures</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Weather Monitoring</h4>
                      <p className="text-gray-600">Real-time global weather tracking and rerouting</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Contact Section */}
      <section className="py-16 bg-red-50 border-l-4 border-red-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AlertTriangle className="h-16 w-16 text-red-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Emergency Support
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              For immediate emergency assistance, contact us directly
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
              <div className="flex items-center bg-white p-4 rounded-lg shadow-lg">
                <Phone className="h-6 w-6 text-red-600 mr-3" />
                <div className="text-left">
                  <p className="text-sm text-gray-600">Emergency Hotline</p>
                  <p className="text-xl font-bold text-slate-800">+421 911 777 555</p>
                </div>
              </div>
              <div className="flex items-center bg-white p-4 rounded-lg shadow-lg">
                <Mail className="h-6 w-6 text-red-600 mr-3" />
                <div className="text-left">
                  <p className="text-sm text-gray-600">Emergency Email</p>
                  <p className="text-xl font-bold text-slate-800">arikhudec@icloud.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Request Form */}
      <section id="support-form" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Request Support
            </h2>
            <p className="text-lg text-gray-600">
              Let us know how we can assist you
            </p>
          </div>

          <Card className="border-0 shadow-2xl">
            <CardContent className="p-12">
              {submitStatus === 'success' && (
                <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium text-lg">✅ Support request submitted successfully!</p>
                  <p className="text-green-600">Our support team will contact you within the next 5 minutes.</p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 font-medium text-lg">❌ Error submitting request</p>
                  <p className="text-red-600">Please try again or contact us directly for immediate assistance.</p>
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
                    <label className="block text-sm font-medium text-slate-800 mb-2">Support Type *</label>
                    <select
                      name="supportType"
                      value={formData.supportType}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    >
                      <option value="">Select support type</option>
                      <option value="Flight Coordination">Flight Coordination</option>
                      <option value="Itinerary Changes">Itinerary Changes</option>
                      <option value="Emergency Assistance">Emergency Assistance</option>
                      <option value="Weather Issues">Weather Issues</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Urgency Level</label>
                    <select
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    >
                      <option value="">Select urgency</option>
                      <option value="Emergency">Emergency (Immediate)</option>
                      <option value="Urgent">Urgent (Within 1 hour)</option>
                      <option value="High">High Priority</option>
                      <option value="Standard">Standard</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-2">Details</label>
                  <textarea
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Please provide detailed information about your support request, including flight numbers, dates, locations, or any other relevant details..."
                    rows={5}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 text-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '🎧 Submitting Request...' : 'Submit Support Request'}
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                <p className="text-gray-600 mb-4">Need immediate assistance?</p>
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
