"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2, Upload } from "lucide-react"
import type { FormField } from "@/types"

export default function CreateEventPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [eventData, setEventData] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    type: "COLLEGE" as "COLLEGE" | "PRIVATE",
    isPaid: false,
    price: 0,
    paymentMethod: "bank" as "bank" | "upi",
    bankDetails: {
      accountNumber: "",
      ifscCode: "",
      accountHolderName: "",
    },
    upiQrCode: null as File | null,
  })

  const [formFields, setFormFields] = useState<FormField[]>([
    {
      id: "name",
      label: "Full Name",
      type: "text",
      required: true,
    },
    {
      id: "email",
      label: "Email Address",
      type: "email",
      required: true,
    },
  ])

  const [newField, setNewField] = useState<Partial<FormField>>({
    label: "",
    type: "text",
    required: false,
    options: [],
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      alert("Event created successfully!")
      router.push("/dashboard/my-events")
    }, 2000)
  }

  const addFormField = () => {
    if (!newField.label) return

    const field: FormField = {
      id: newField.label.toLowerCase().replace(/\s+/g, "_"),
      label: newField.label,
      type: newField.type || "text",
      required: newField.required || false,
      options: newField.type === "dropdown" ? newField.options : undefined,
    }

    setFormFields([...formFields, field])
    setNewField({
      label: "",
      type: "text",
      required: false,
      options: [],
    })
  }

  const removeFormField = (index: number) => {
    if (index < 2) return // Don't allow removing name and email
    setFormFields(formFields.filter((_, i) => i !== index))
  }

  const addOption = () => {
    if (!newField.options) {
      setNewField({ ...newField, options: [""] })
    } else {
      setNewField({
        ...newField,
        options: [...newField.options, ""],
      })
    }
  }

  const updateOption = (index: number, value: string) => {
    if (!newField.options) return
    const updatedOptions = [...newField.options]
    updatedOptions[index] = value
    setNewField({ ...newField, options: updatedOptions })
  }

  const removeOption = (index: number) => {
    if (!newField.options) return
    setNewField({
      ...newField,
      options: newField.options.filter((_, i) => i !== index),
    })
  }

  const handlePaidEventToggle = (checked: boolean) => {
    setEventData({ ...eventData, isPaid: checked, price: checked ? eventData.price : 0 })

    if (checked) {
      // Auto-add payment screenshot field if not already present
      const hasPaymentField = formFields.some((field) => field.id === "payment_screenshot")
      if (!hasPaymentField) {
        const paymentField: FormField = {
          id: "payment_screenshot",
          label: "Payment Screenshot",
          type: "file",
          required: true,
        }
        setFormFields([...formFields, paymentField])
      }
    } else {
      // Remove payment screenshot field when switching to free
      setFormFields(formFields.filter((field) => field.id !== "payment_screenshot"))
    }
  }

  const handleUpiQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setEventData({ ...eventData, upiQrCode: file })
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Create New Event</h1>
        <p className="text-muted-foreground">Fill out the details to create your event</p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Event Name *</Label>
                <Input
                  id="name"
                  value={eventData.name}
                  onChange={(e) => setEventData({ ...eventData, name: e.target.value })}
                  placeholder="Enter event name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Event Type *</Label>
                <Select
                  value={eventData.type}
                  onValueChange={(value: "COLLEGE" | "PRIVATE") => setEventData({ ...eventData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="COLLEGE">College</SelectItem>
                    <SelectItem value="PRIVATE">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={eventData.description}
                onChange={(e) => setEventData({ ...eventData, description: e.target.value })}
                placeholder="Describe your event"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={eventData.date}
                  onChange={(e) => setEventData({ ...eventData, date: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time *</Label>
                <Input
                  id="time"
                  type="time"
                  value={eventData.time}
                  onChange={(e) => setEventData({ ...eventData, time: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="venue">Venue *</Label>
                <Input
                  id="venue"
                  value={eventData.venue}
                  onChange={(e) => setEventData({ ...eventData, venue: e.target.value })}
                  placeholder="Event venue"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Event Poster</Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-2">Click to upload or drag and drop</p>
                  <p className="text-sm text-muted-foreground">PNG, JPG up to 10MB</p>
                  <Button type="button" variant="outline" className="mt-4 bg-transparent">
                    Choose File
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing */}
        <Card>
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-2">
              <Switch id="paid" checked={eventData.isPaid} onCheckedChange={handlePaidEventToggle} />
              <Label htmlFor="paid">This is a paid event</Label>
            </div>

            {eventData.isPaid && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="price">Registration Fee (₹)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={eventData.price}
                    onChange={(e) => setEventData({ ...eventData, price: Number(e.target.value) })}
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div className="space-y-4">
                  <Label>Payment Method</Label>
                  <div className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="bank"
                        name="paymentMethod"
                        value="bank"
                        checked={eventData.paymentMethod === "bank"}
                        onChange={(e) =>
                          setEventData({ ...eventData, paymentMethod: e.target.value as "bank" | "upi" })
                        }
                      />
                      <Label htmlFor="bank">Bank Details</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="upi"
                        name="paymentMethod"
                        value="upi"
                        checked={eventData.paymentMethod === "upi"}
                        onChange={(e) =>
                          setEventData({ ...eventData, paymentMethod: e.target.value as "bank" | "upi" })
                        }
                      />
                      <Label htmlFor="upi">UPI QR Code</Label>
                    </div>
                  </div>
                </div>

                {eventData.paymentMethod === "bank" && (
                  <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                    <h4 className="font-medium">Bank Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="accountNumber">Account Number</Label>
                        <Input
                          id="accountNumber"
                          value={eventData.bankDetails.accountNumber}
                          onChange={(e) =>
                            setEventData({
                              ...eventData,
                              bankDetails: { ...eventData.bankDetails, accountNumber: e.target.value },
                            })
                          }
                          placeholder="Enter account number"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ifscCode">IFSC Code</Label>
                        <Input
                          id="ifscCode"
                          value={eventData.bankDetails.ifscCode}
                          onChange={(e) =>
                            setEventData({
                              ...eventData,
                              bankDetails: { ...eventData.bankDetails, ifscCode: e.target.value },
                            })
                          }
                          placeholder="Enter IFSC code"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="accountHolderName">Account Holder Name</Label>
                      <Input
                        id="accountHolderName"
                        value={eventData.bankDetails.accountHolderName}
                        onChange={(e) =>
                          setEventData({
                            ...eventData,
                            bankDetails: { ...eventData.bankDetails, accountHolderName: e.target.value },
                          })
                        }
                        placeholder="Enter account holder name"
                      />
                    </div>
                  </div>
                )}

                {eventData.paymentMethod === "upi" && (
                  <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                    <h4 className="font-medium">UPI QR Code</h4>
                    <div className="space-y-2">
                      <Label htmlFor="upiQr">Upload UPI QR Code</Label>
                      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-2">Upload your UPI QR code image</p>
                        <p className="text-xs text-muted-foreground mb-3">PNG, JPG up to 5MB</p>
                        <input
                          type="file"
                          id="upiQr"
                          accept="image/*"
                          onChange={handleUpiQrUpload}
                          className="hidden"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => document.getElementById("upiQr")?.click()}
                        >
                          Choose File
                        </Button>
                        {eventData.upiQrCode && (
                          <p className="text-sm text-green-600 mt-2">✓ {eventData.upiQrCode.name}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-medium text-blue-900">Payment Verification</h4>
                      <p className="text-sm text-blue-800">
                        For payment verification, a "Payment Screenshot" field has been automatically added to your
                        registration form. Participants will be required to upload a screenshot of their payment
                        confirmation when registering for this event.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Registration Form Builder */}
        <Card>
          <CardHeader>
            <CardTitle>Registration Form</CardTitle>
            <p className="text-sm text-muted-foreground">Customize the registration form for your event</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Existing Fields */}
            <div className="space-y-4">
              <h4 className="font-medium">Form Fields</h4>
              {formFields.map((field, index) => (
                <div key={field.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-medium">{field.label}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="outline">{field.type}</Badge>
                        {field.required && <Badge variant="secondary">Required</Badge>}
                        {field.id === "payment_screenshot" && (
                          <Badge variant="default" className="bg-blue-500">
                            Payment Verification
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  {index >= 2 && field.id !== "payment_screenshot" && (
                    <Button type="button" variant="outline" size="sm" onClick={() => removeFormField(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <Separator />

            {/* Add New Field */}
            <div className="space-y-4">
              <h4 className="font-medium">Add New Field</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Field Label</Label>
                  <Input
                    value={newField.label}
                    onChange={(e) => setNewField({ ...newField, label: e.target.value })}
                    placeholder="Enter field label"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Field Type</Label>
                  <Select
                    value={newField.type}
                    onValueChange={(value: "text" | "email" | "dropdown" | "file") =>
                      setNewField({ ...newField, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="dropdown">Dropdown</SelectItem>
                      <SelectItem value="file">File Upload</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="required"
                  checked={newField.required}
                  onCheckedChange={(checked) => setNewField({ ...newField, required: checked })}
                />
                <Label htmlFor="required">Required field</Label>
              </div>

              {newField.type === "dropdown" && (
                <div className="space-y-2">
                  <Label>Options</Label>
                  {newField.options?.map((option, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                      />
                      <Button type="button" variant="outline" size="sm" onClick={() => removeOption(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={addOption}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Option
                  </Button>
                </div>
              )}

              <Button type="button" onClick={addFormField} disabled={!newField.label}>
                <Plus className="mr-2 h-4 w-4" />
                Add Field
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading} className="flex-1">
            {isLoading ? "Creating Event..." : "Create Event"}
          </Button>
          <Button type="button" variant="outline">
            Save as Draft
          </Button>
        </div>
      </form>
    </div>
  )
}
