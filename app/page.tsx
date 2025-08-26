import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Shield, Zap, CreditCard, BarChart3, ChevronDown, Mail, Phone } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">STKPortal</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                Features
              </Link>
              <Link href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                Pricing
              </Link>
              <Link href="#docs" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                Docs
              </Link>
              <Link href="#support" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                Support
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/signin">Sign In</Link>
              </Button>
              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" asChild>
                <Link href="/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              All-in-One Finance and
              <br />
              Payments Hub
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simplify your business payments with our powerful M-Pesa STK Push API. Send payment prompts directly to
              customer phones with 99.9% delivery rate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 px-8 py-3">
                Get Started Free
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-3 bg-transparent">
                Watch Demo
              </Button>
            </div>
          </div>

          <div className="mt-16 flex justify-center items-end space-x-8">
            <div className="w-64 h-96 bg-gray-900 rounded-3xl p-2 transform rotate-12">
              <div className="w-full h-full bg-white rounded-2xl p-4 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs font-semibold">9:41</div>
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  </div>
                </div>
                <div className="text-lg font-bold mb-2">Dashboard</div>
                <div className="space-y-2 flex-1">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-20 bg-emerald-100 rounded mt-4"></div>
                </div>
              </div>
            </div>

            <div className="w-64 h-96 bg-gray-900 rounded-3xl p-2 z-10">
              <div className="w-full h-full bg-white rounded-2xl p-4 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs font-semibold">9:41</div>
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  </div>
                </div>
                <div className="text-lg font-bold mb-4">STK Push</div>
                <div className="space-y-4 flex-1">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">Amount</div>
                    <div className="font-bold">KES 1,500</div>
                  </div>
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">Phone</div>
                    <div className="font-bold">+254 700 123456</div>
                  </div>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 mt-4">Send Payment</Button>
                </div>
              </div>
            </div>

            <div className="w-64 h-96 bg-gray-900 rounded-3xl p-2 transform -rotate-12">
              <div className="w-full h-full bg-white rounded-2xl p-4 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs font-semibold">9:41</div>
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  </div>
                </div>
                <div className="text-lg font-bold mb-2">Analytics</div>
                <div className="space-y-2 flex-1">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  <div className="h-16 bg-emerald-100 rounded mt-4"></div>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="h-8 bg-emerald-100 rounded"></div>
                    <div className="h-8 bg-purple-100 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex justify-center items-center space-x-12 opacity-60">
            <div className="text-sm font-medium text-gray-500">Trusted by</div>
            <div className="flex items-center space-x-8">
              <div className="w-20 h-8 bg-gray-200 rounded"></div>
              <div className="w-20 h-8 bg-gray-200 rounded"></div>
              <div className="w-20 h-8 bg-gray-200 rounded"></div>
              <div className="w-20 h-8 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">Pay only for successful transactions with no hidden fees</p>
          </div>

          <Card className="bg-white border-emerald-200 border-2 max-w-4xl mx-auto">
            <CardContent className="p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-6">
                    Most Popular Choice
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Pay Per Transaction</h3>
                  <div className="text-5xl font-bold text-emerald-600 mb-2">
                    KES 5<span className="text-xl font-normal text-gray-500">/transaction</span>
                  </div>
                  <p className="text-lg text-gray-600 mb-8">
                    Only pay for successful STK Push transactions. No setup fees, monthly charges, or hidden costs. You
                    only pay when your customers successfully complete payments.
                  </p>
                  <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 px-8 py-3 w-full lg:w-auto">
                    Get Started Free
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-emerald-50 rounded-lg">
                      <div className="text-2xl font-bold text-emerald-600 mb-1">99.9%</div>
                      <div className="text-sm text-gray-600">Success Rate</div>
                    </div>
                    <div className="text-center p-4 bg-emerald-50 rounded-lg">
                      <div className="text-2xl font-bold text-emerald-600 mb-1">&lt;2s</div>
                      <div className="text-sm text-gray-600">Response Time</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 text-lg">Everything included:</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">Unlimited API calls</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">Real-time callbacks</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">Advanced analytics</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">24/7 support</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">Sandbox testing</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">Custom webhooks</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Built for Your Business Growth</h2>
            <p className="text-xl text-gray-600">Everything you need to accept M-Pesa payments seamlessly</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-emerald-50 border-emerald-200 p-8">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Automated Processing</h3>
                <p className="text-gray-600 mb-6">
                  Automatically process STK push requests with instant callbacks and real-time status updates.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mr-2" />
                    Instant payment prompts
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mr-2" />
                    Real-time callbacks
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mr-2" />
                    99.9% uptime guarantee
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-emerald-100 border-emerald-300 p-8">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-emerald-700 rounded-xl flex items-center justify-center mb-6">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Transaction Reports</h3>
                <p className="text-gray-600 mb-6">
                  Comprehensive analytics and reporting to track your payment performance and customer behavior.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-700 mr-2" />
                    Detailed analytics
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-700 mr-2" />
                    Custom reports
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-700 mr-2" />
                    Export capabilities
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-emerald-50 border-emerald-200 p-8">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Multi-Currency Support</h3>
                <p className="text-gray-600 mb-6">
                  Support for multiple currencies with automatic conversion and competitive exchange rates.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mr-2" />
                    KES primary support
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mr-2" />
                    Auto conversion
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mr-2" />
                    Competitive rates
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold leading-tight">Financial Insights Made Easy</h2>
            <p className="text-xl text-gray-600">
              Get deep insights into your payment performance with our analytics dashboard
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-emerald-50 border-emerald-200 p-8">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Send & Receive Funds Across Borders</h3>
                <p className="text-gray-600 mb-6">
                  Process international payments with our secure STK push integration and multi-currency support.
                </p>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-500">Success Rate</span>
                    <span className="text-lg font-bold text-emerald-600">98.7%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-emerald-600 h-2 rounded-full" style={{ width: "98.7%" }}></div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-emerald-100 border-emerald-300 p-8">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Smart Alerts & Updates on Currency rate</h3>
                <p className="text-gray-600 mb-6">
                  Stay informed with real-time notifications about exchange rates, transaction status, and system
                  updates.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                      <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-600">USD rate updated</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-emerald-200 rounded-full flex items-center justify-center">
                      <div className="w-4 h-4 bg-emerald-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-600">Payment confirmed</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                      <div className="w-4 h-4 bg-emerald-700 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-600">Transaction complete</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="border-emerald-700 text-emerald-700 hover:bg-emerald-50 bg-transparent"
                >
                  View Alerts
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about our STK Push API</p>
          </div>

          <div className="space-y-6">
            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center w-full px-8 py-6 text-left cursor-pointer hover:bg-gray-50 transition-colors">
                <span className="text-lg font-semibold text-gray-900">How does the STK Push API work?</span>
                <ChevronDown className="w-5 h-5 text-emerald-600 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                Our STK Push API sends payment prompts directly to your customer's phone. They receive a notification,
                enter their M-Pesa PIN, and the payment is processed instantly with real-time callbacks to your system.
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center w-full px-8 py-6 text-left cursor-pointer hover:bg-gray-50 transition-colors">
                <span className="text-lg font-semibold text-gray-900">What are the integration requirements?</span>
                <ChevronDown className="w-5 h-5 text-emerald-600 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                You need a valid Safaricom business shortcode (Paybill or Till number), API credentials, and a callback
                URL to receive payment notifications. Our documentation provides step-by-step integration guides.
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center w-full px-8 py-6 text-left cursor-pointer hover:bg-gray-50 transition-colors">
                <span className="text-lg font-semibold text-gray-900">How much does it cost per transaction?</span>
                <ChevronDown className="w-5 h-5 text-emerald-600 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                We charge KES 5 per successful transaction. There are no setup fees, monthly charges, or hidden costs.
                You only pay when your customers successfully complete payments.
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center w-full px-8 py-6 text-left cursor-pointer hover:bg-gray-50 transition-colors">
                <span className="text-lg font-semibold text-gray-900">Is there a sandbox environment for testing?</span>
                <ChevronDown className="w-5 h-5 text-emerald-600 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                Yes! We provide a full sandbox environment where you can test STK Push requests without processing real
                money. Perfect for development and testing your integration before going live.
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center w-full px-8 py-6 text-left cursor-pointer hover:bg-gray-50 transition-colors">
                <span className="text-lg font-semibold text-gray-900">What happens if a transaction fails?</span>
                <ChevronDown className="w-5 h-5 text-emerald-600 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                Failed transactions are not charged. You'll receive a callback with the failure reason (insufficient
                funds, cancelled by user, timeout, etc.) so you can handle it appropriately in your application.
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center w-full px-8 py-6 text-left cursor-pointer hover:bg-gray-50 transition-colors">
                <span className="text-lg font-semibold text-gray-900">Do you provide 24/7 support?</span>
                <ChevronDown className="w-5 h-5 text-emerald-600 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                Yes, we offer 24/7 technical support via email, phone, and live chat. Our support team consists of
                experienced developers who understand M-Pesa integrations and can help resolve issues quickly.
              </div>
            </details>
          </div>
        </div>
      </section>

      <section id="support" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get Support When You Need It</h2>
            <p className="text-xl text-gray-600">
              Our expert team is here to help you succeed with M-Pesa integrations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
            <Card className="group p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-emerald-200">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                    <Mail className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Email Support</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Send detailed questions and get comprehensive responses from our M-Pesa integration specialists
                      within 2 hours.
                    </p>
                    <div className="text-emerald-600 font-semibold mb-4">support@stkportal.com</div>
                    <Button className="bg-emerald-600 hover:bg-emerald-700">Send Email</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-emerald-200">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                    <Phone className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Phone Support</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Direct access to senior developers for urgent issues, complex integrations, and enterprise-level
                      support needs.
                    </p>
                    <div className="text-emerald-600 font-semibold mb-4">+254 700 123 456</div>
                    <Button className="bg-emerald-600 hover:bg-emerald-700">Call Now</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold leading-tight">Take Charge of Your Finances</h2>
              <p className="text-xl text-gray-300">
                Join thousands of businesses using our STK Push API to create seamless payment experiences.
              </p>
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 px-8 py-3">
                Get Started Free
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="w-64 h-96 bg-gray-800 rounded-3xl p-2">
                <div className="w-full h-full bg-white rounded-2xl p-4 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-xs font-semibold text-gray-900">9:41</div>
                    <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    </div>
                  </div>
                  <div className="text-lg font-bold mb-4 text-gray-900">STKPortal</div>
                  <div className="space-y-4 flex-1">
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <div className="text-xs text-gray-500 mb-1">Balance</div>
                      <div className="font-bold text-gray-900">KES 45,230</div>
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-lg">
                      <div className="text-xs text-emerald-600 mb-1">Recent Transaction</div>
                      <div className="font-bold text-gray-900">+KES 1,500</div>
                    </div>
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">Send Payment</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">STKPortal</span>
              </div>
              <p className="text-sm text-gray-600">
                The most reliable STK Push API for Kenyan businesses. Simple, secure, and scalable.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900">Resources</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <Link href="#" className="block hover:text-emerald-600">
                  Documentation
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  API Reference
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  SDKs
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  Status Page
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900">Legal Information</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <Link href="#" className="block hover:text-emerald-600">
                  Privacy Policy
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  Terms of Service
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  Cookie Policy
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  Security
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900">Support</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <Link href="#" className="block hover:text-emerald-600">
                  Help Center
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  Contact Support
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  Community
                </Link>
                <Link href="#" className="block hover:text-emerald-600">
                  System Status
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-500">© 2024 STKPortal. All rights reserved.</div>
            <div className="text-sm text-gray-500 mt-4 md:mt-0">Made with ❤️ in Kenya</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
