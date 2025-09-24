"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Star, MessageSquare, User, Calendar } from "lucide-react"
import { toast } from "sonner"

interface Review {
  id: string
  name: string
  rating: number
  date: string
  comment: string
  product: string
  verified: boolean
}

export default function ReviewsPage() {
  const [language, setLanguage] = useState<"en" | "ta">("en")
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 5,
    comment: "",
    product: "",
  })

  const translations = {
    en: {
      title: "Customer Reviews & Feedback",
      subtitle: "What our customers say about our handcrafted elephant statues",
      writeReview: "Write a Review",
      yourName: "Your Name",
      yourEmail: "Your Email",
      rating: "Rating",
      selectProduct: "Select Product",
      yourReview: "Your Review",
      submitReview: "Submit Review",
      cancel: "Cancel",
      verified: "Verified Purchase",
      helpful: "Helpful",
      showMore: "Show More Reviews",
      noReviews: "No reviews yet",
      noReviewsDesc: "Be the first to share your experience with our elephant statues!",
      allProducts: "All Products",
      reviewSubmitted: "Review submitted successfully!",
      thankYou: "Thank you for your feedback!",
    },
    ta: {
      title: "வாடிக்கையாளர் மதிப்புரைகள் மற்றும் கருத்துக்கள்",
      subtitle: "எங்கள் கைவினைப்பொருள் யானை சிலைகள் பற்றி எங்கள் வாடிக்கையாளர்கள் என்ன சொல்கிறார்கள்",
      writeReview: "மதிப்புரை எழுதுங்கள்",
      yourName: "உங்கள் பெயர்",
      yourEmail: "உங்கள் மின்னஞ்சல்",
      rating: "மதிப்பீடு",
      selectProduct: "தயாரிப்பைத் தேர்ந்தெடுக்கவும்",
      yourReview: "உங்கள் மதிப்புரை",
      submitReview: "மதிப்புரையை சமர்ப்பிக்கவும்",
      cancel: "ரத்து செய்",
      verified: "சரிபார்க்கப்பட்ட வாங்குதல்",
      helpful: "உதவிகரமானது",
      showMore: "மேலும் மதிப்புரைகளைக் காட்டு",
      noReviews: "இன்னும் மதிப்புரைகள் இல்லை",
      noReviewsDesc: "எங்கள் யானை சிலைகளுடனான உங்கள் அனுபவத்தைப் பகிர்ந்து கொள்ளும் முதல் நபராக இருங்கள்!",
      allProducts: "அனைத்து தயாரிப்புகள்",
      reviewSubmitted: "மதிப்புரை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
      thankYou: "உங்கள் கருத்துக்கு நன்றி!",
    },
  }

  const t = translations[language]

  // Sample reviews data
  const reviews: Review[] = [
    {
      id: "1",
      name: "Priya Sharma",
      rating: 5,
      date: "2024-01-15",
      comment:
        "Absolutely beautiful craftsmanship! The mahogany elephant statue is stunning and brings such positive energy to our home. The details are incredible and it arrived perfectly packaged.",
      product: "Majestic Mahogany Elephant - 2ft",
      verified: true,
    },
    {
      id: "2",
      name: "Rajesh Kumar",
      rating: 5,
      date: "2024-01-10",
      comment:
        "Excellent quality and fast delivery. The rosewood elephant is exactly as described. My family loves it and we've received many compliments from guests.",
      product: "Royal Rosewood Elephant - 1.5ft",
      verified: true,
    },
    {
      id: "3",
      name: "Meera Patel",
      rating: 4,
      date: "2024-01-08",
      comment:
        "Very happy with the purchase. The elephant statue is well-crafted and the wood quality is excellent. Only minor issue was the delivery took a bit longer than expected.",
      product: "Sacred Mahogany Elephant - 3ft",
      verified: true,
    },
    {
      id: "4",
      name: "Arjun Reddy",
      rating: 5,
      date: "2024-01-05",
      comment:
        "Outstanding work! The attention to detail is remarkable. This elephant statue has become the centerpiece of our living room. Highly recommended!",
      product: "Divine Rosewood Elephant - 2.5ft",
      verified: true,
    },
    {
      id: "5",
      name: "Lakshmi Nair",
      rating: 5,
      date: "2024-01-02",
      comment:
        "Perfect for our home temple. The spiritual energy this elephant brings is amazing. The craftsmanship is top-notch and it's exactly what we were looking for.",
      product: "Blessed Mahogany Elephant - 1ft",
      verified: true,
    },
  ]

  const productOptions = [
    "Majestic Mahogany Elephant - 2ft",
    "Royal Rosewood Elephant - 1.5ft",
    "Sacred Mahogany Elephant - 3ft",
    "Divine Rosewood Elephant - 2.5ft",
    "Blessed Mahogany Elephant - 1ft",
    "Graceful Rosewood Elephant - 4ft",
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
    ))
  }

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.comment) {
      toast.error(
        language === "en" ? "Please fill in all required fields" : "தயவுசெய்து அனைத்து தேவையான புலங்களையும் நிரப்பவும்",
      )
      return
    }

    // Here you would typically send the review to your backend
    toast.success(t.reviewSubmitted)
    toast.success(t.thankYou)

    // Reset form
    setFormData({
      name: "",
      email: "",
      rating: 5,
      comment: "",
      product: "",
    })
    setShowForm(false)
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <Header language={language} onLanguageChange={setLanguage} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-4 text-balance">{t.title}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">{t.subtitle}</p>
          </div>

          {/* Write Review Button */}
          <div className="flex justify-center mb-8">
            <Button onClick={() => setShowForm(!showForm)} size="lg">
              <MessageSquare className="w-5 h-5 mr-2" />
              {t.writeReview}
            </Button>
          </div>

          {/* Review Form */}
          {showForm && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>{t.writeReview}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">{t.yourName} *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder={language === "en" ? "Enter your name" : "உங்கள் பெயரை உள்ளிடவும்"}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">{t.yourEmail} *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder={language === "en" ? "Enter your email" : "உங்கள் மின்னஞ்சலை உள்ளிடவும்"}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="rating">{t.rating}</Label>
                      <select
                        id="rating"
                        value={formData.rating}
                        onChange={(e) => handleInputChange("rating", Number.parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background"
                      >
                        {[5, 4, 3, 2, 1].map((rating) => (
                          <option key={rating} value={rating}>
                            {rating} {rating === 1 ? "Star" : "Stars"}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="product">{t.selectProduct}</Label>
                      <select
                        id="product"
                        value={formData.product}
                        onChange={(e) => handleInputChange("product", e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background"
                      >
                        <option value="">{t.allProducts}</option>
                        {productOptions.map((product) => (
                          <option key={product} value={product}>
                            {product}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="comment">{t.yourReview} *</Label>
                    <Textarea
                      id="comment"
                      value={formData.comment}
                      onChange={(e) => handleInputChange("comment", e.target.value)}
                      placeholder={
                        language === "en"
                          ? "Share your experience with our elephant statues..."
                          : "எங்கள் யானை சிலைகளுடனான உங்கள் அனுபவத்தைப் பகிர்ந்து கொள்ளுங்கள்..."
                      }
                      rows={4}
                      required
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button type="submit" className="flex-1">
                      {t.submitReview}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                      {t.cancel}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Reviews List */}
          <div className="space-y-6">
            {reviews.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <MessageSquare className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{t.noReviews}</h3>
                  <p className="text-muted-foreground">{t.noReviewsDesc}</p>
                </CardContent>
              </Card>
            ) : (
              reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{review.name}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {new Date(review.date).toLocaleDateString(language === "en" ? "en-US" : "ta-IN")}
                            {review.verified && (
                              <Badge variant="secondary" className="text-xs">
                                {t.verified}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                    </div>

                    {review.product && (
                      <div className="mb-3">
                        <Badge variant="outline">{review.product}</Badge>
                      </div>
                    )}

                    <p className="text-muted-foreground leading-relaxed text-pretty mb-4">{review.comment}</p>

                    <div className="flex items-center gap-4 text-sm">
                      <Button variant="ghost" size="sm">
                        <Star className="w-4 h-4 mr-1" />
                        {t.helpful}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Show More Button */}
          {reviews.length > 0 && (
            <div className="text-center mt-8">
              <Button variant="outline" size="lg">
                {t.showMore}
              </Button>
            </div>
          )}
        </div>
      </div>

      <Footer language={language} />
    </div>
  )
}
