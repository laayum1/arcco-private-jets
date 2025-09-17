"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Package, Truck, Shield, CheckCircle, Phone, Mail, Clock, Thermometer, Lock, Globe, Scale, FileText } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function CargoPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    cargoType: '',
    weight: '',
    route: '',
    timeline: '',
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

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.cargoType) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const discordMessage = {
        embeds: [{
          title: "📦 New Cargo Services Request - Arcco",
          color: 0x1e293b,
          fields: [
            {
              name: "👤 Client Information",
              value: `**Name:** ${formData.firstName} ${formData.lastName}\n**Email:** ${formData.email}\n**Phone:** ${formData.phone || 'Not provided'}`,
              inline: false
            },
            {
              name: "📦 Cargo Details",
              value: `**Type:** ${formData.cargoType}\n**Weight:** ${formData.weight || 'To be determined'}\n**Route:** ${formData.route || 'To be discussed'}\n**Timeline:** ${formData.timeline || 'Flexible'}`,
              inline: false
            }
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "Arcco Private Jets - Cargo Services"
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
          cargoType: '',
          weight: '',
          route: '',
          timeline: '',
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
              <Button onClick={() => document.getElementById('cargo-form')?.scrollIntoView({ behavior: 'smooth' })} className="bg-slate-800 hover:bg-slate-700 text-white transition-all hover:scale-[1.02]">Request Quote</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              Premium Cargo Services
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Secure Cargo
              <br />
              <span className="bg-gradient-to-r from-orange-200 to-white bg-clip-text text-transparent">
                Transport Excellence
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              When your valuable cargo demands the highest level of security, speed, and reliability, our specialized cargo services deliver with climate-controlled environments and real-time tracking.
            </p>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-slate-800 text-white">Specialized Transport</Badge>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                Beyond Standard Freight
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-slate-800">When time is critical and security is paramount,</strong> our cargo services provide the speed and reliability that standard freight cannot match. From priceless artwork to urgent medical supplies, we treat every shipment as if it were our own.
                </p>
                <p>
                  Our specialized cargo aircraft feature climate-controlled environments, advanced security systems, and real-time tracking capabilities, ensuring your valuable items arrive in perfect condition, exactly when you need them.
                </p>
                <p>
                  With expedited customs clearance and direct airport-to-airport service, we eliminate the delays and handling risks associated with commercial freight networks.
                </p>
              </div>
            </div>
            <div className="relative">
              <Card className="border-0 shadow-2xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="h-96 bg-gradient-to-br from-orange-100 to-slate-100 flex items-center justify-center">
                    <div className="text-center">
                      <Package className="h-20 w-20 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-600 font-medium">Premium Cargo Services</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Cargo Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Specialized Cargo Services
            </h2>
            <p className="text-lg text-gray-600">
              Expert handling for the most valuable and time-sensitive shipments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">High-Value Items</h3>
                <p className="text-gray-600">
                  Artwork, jewelry, antiques, and other precious items requiring maximum security and care.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Time-Critical Cargo</h3>
                <p className="text-gray-600">
                  Urgent business materials, legal documents, and time-sensitive deliveries.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Thermometer className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Temperature-Sensitive</h3>
                <p className="text-gray-600">
                  Medical supplies, pharmaceuticals, and items requiring specific temperature control.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Scale className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Oversized Cargo</h3>
                <p className="text-gray-600">
                  Large or unusually shaped items that require specialized handling and aircraft configuration.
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
              The Arcco Cargo Advantage
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                  Advanced Security
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Secure Chain of Custody</h4>
                      <p className="text-gray-600">Complete documentation and tracking from pickup to delivery</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Armed Security</h4>
                      <p className="text-gray-600">Available for high-value shipments requiring maximum protection</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">GPS Tracking</h4>
                      <p className="text-gray-600">Real-time location monitoring throughout the journey</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                  Climate Control
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Temperature Monitoring</h4>
                      <p className="text-gray-600">Precise temperature control and continuous monitoring</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Humidity Control</h4>
                      <p className="text-gray-600">Optimal humidity levels for sensitive items</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Pressurized Environment</h4>
                      <p className="text-gray-600">Controlled cabin pressure for delicate cargo</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                  Expedited Service
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Direct Routing</h4>
                      <p className="text-gray-600">Point-to-point delivery without intermediate stops</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Fast Customs Clearance</h4>
                      <p className="text-gray-600">Expedited customs processing and documentation</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-800">Door-to-Door Service</h4>
                      <p className="text-gray-600">Complete logistics from pickup to final destination</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Cargo Specifications
            </h2>
            <p className="text-lg text-gray-600">
              Our fleet can accommodate a wide range of cargo requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Scale className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Weight Capacity</h3>
                <p className="text-3xl font-bold text-slate-800 mb-2">25,000 lbs</p>
                <p className="text-gray-600">Maximum cargo weight</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Cargo Volume</h3>
                <p className="text-3xl font-bold text-slate-800 mb-2">6,000 ft³</p>
                <p className="text-gray-600">Maximum cargo space</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Range</h3>
                <p className="text-3xl font-bold text-slate-800 mb-2">6,000 nm</p>
                <p className="text-gray-600">Maximum range</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Availability</h3>
                <p className="text-3xl font-bold text-slate-800 mb-2">24/7</p>
                <p className="text-gray-600">Emergency service</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Cargo Request Form */}
      <section id="cargo-form" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Request Cargo Service
            </h2>
            <p className="text-lg text-gray-600">
              Tell us about your cargo requirements and we'll provide a customized solution
            </p>
          </div>

          <Card className="border-0 shadow-2xl">
            <CardContent className="p-12">
              {submitStatus === 'success' && (
                <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium text-lg">✅ Cargo request submitted successfully!</p>
                  <p className="text-green-600">Our cargo specialists will contact you within 2 hours to discuss your requirements.</p>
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
                    <label className="block text-sm font-medium text-slate-800 mb-2">Cargo Type *</label>
                    <select
                      name="cargoType"
                      value={formData.cargoType}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    >
                      <option value="">Select cargo type</option>
                      <option value="High-Value Items">High-Value Items (Artwork, Jewelry, etc.)</option>
                      <option value="Time-Critical">Time-Critical Cargo</option>
                      <option value="Temperature-Sensitive">Temperature-Sensitive Items</option>
                      <option value="Medical Supplies">Medical Supplies / Pharmaceuticals</option>
                      <option value="Oversized Cargo">Oversized or Heavy Cargo</option>
                      <option value="Documents">Important Documents</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Estimated Weight</label>
                    <select
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    >
                      <option value="">Select weight range</option>
                      <option value="Under 100 lbs">Under 100 lbs</option>
                      <option value="100-500 lbs">100-500 lbs</option>
                      <option value="500-1,000 lbs">500-1,000 lbs</option>
                      <option value="1,000-5,000 lbs">1,000-5,000 lbs</option>
                      <option value="5,000-15,000 lbs">5,000-15,000 lbs</option>
                      <option value="Over 15,000 lbs">Over 15,000 lbs</option>
                      <option value="Unknown">To be determined</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Route</label>
                    <input
                      type="text"
                      name="route"
                      value={formData.route}
                      onChange={handleInputChange}
                      placeholder="From - To (e.g., New York - London)"
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-800 mb-2">Timeline</label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                    >
                      <option value="">Select timeline</option>
                      <option value="Emergency (Same Day)">Emergency (Same Day)</option>
                      <option value="Urgent (Within 24 hours)">Urgent (Within 24 hours)</option>
                      <option value="Within 48 hours">Within 48 hours</option>
                      <option value="Within 1 week">Within 1 week</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-2">Cargo Details</label>
                  <textarea
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Please provide detailed information about your cargo including dimensions, special handling requirements, temperature needs, security requirements, packaging details, or any other specific instructions..."
                    rows={5}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-lg"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 text-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '📦 Processing Request...' : 'Request Cargo Quote'}
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                <p className="text-gray-600 mb-4">Need immediate cargo assistance?</p>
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
