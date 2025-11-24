"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from 'lucide-react'

export default function OrderForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    email: "",
    phone: "",
    quantity: "1-unit",
    delivery: "24hrs",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit order")
      }

      setSubmitted(true)
    } catch (error) {
      console.error("Error submitting order:", error)
      setError(error instanceof Error ? error.message : "There was an error submitting your order. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section id="order" className="mx-auto max-w-6xl px-6 py-20">
        <Card className="text-center p-8">
          <CardContent className="space-y-4">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-foreground">Order Submitted Successfully!</h3>
            <p className="text-muted-foreground">
              Thank you for your order. We've sent a confirmation email and will contact you within 24 hours to confirm
              delivery details.
            </p>
          </CardContent>
        </Card>
      </section>
    )
  }

  return (
    <section id="order" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-bold text-foreground">Ready to reclaim your time?</h2>
          <p className="mb-6 text-lg text-muted-foreground">
            Join thousands of satisfied customers who have transformed their homes. Order your Smart Sweeper today and
            get free delivery.
          </p>
        </div>
        <div style={{ borderColor: 'var(--border)' }} className="rounded-2xl bg-card border p-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">Smart Sweeper Order</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Please ensure you are available within 24-48 hours to receive your order.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base font-semibold">
                    Name <span className="text-red-500">*</span>
                  </Label>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      id="firstName"
                      placeholder="First"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      required
                      className="border-input"
                    />
                    <Input
                      id="lastName"
                      placeholder="Last"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      required
                      className="border-input"
                    />
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-base font-semibold">
                    Delivery Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="address"
                    placeholder="Address Line 1"
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    required
                    className="border-input"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-semibold">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="border-input"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base font-semibold">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    required
                    className="border-input"
                  />
                </div>

                {/* Quantity Dropdown */}
                <div className="space-y-2">
                  <Label htmlFor="quantity" className="text-base font-semibold">
                    How many units do you need? <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.quantity}
                    onValueChange={(value) => handleInputChange("quantity", value)}
                    required
                  >
                    <SelectTrigger className="border-input">
                      <SelectValue placeholder="Select quantity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-unit">1 Unit + Free Delivery</SelectItem>
                      <SelectItem value="2-units">2 Units + Free Delivery (Save 10%)</SelectItem>
                      <SelectItem value="3-units">3 Units + Free Delivery (Save 15%)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Delivery Time */}
                <div className="space-y-2">
                  <Label htmlFor="delivery" className="text-base font-semibold">
                    When do you want it delivered? <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.delivery}
                    onValueChange={(value) => handleInputChange("delivery", value)}
                    required
                  >
                    <SelectTrigger className="border-input">
                      <SelectValue placeholder="Select delivery time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24hrs">Within 24 hours</SelectItem>
                      <SelectItem value="48hrs">Within 48 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800 text-sm">{error}</p>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 text-base font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing Order...
                    </>
                  ) : (
                    "Complete Order"
                  )}
                </Button>

                {/* Trust signals */}
                <p className="text-xs text-muted-foreground text-center">
                  ✓ 30-day money-back guarantee • ✓ Free delivery • ✓ Lifetime support
                </p>

                <div />
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
