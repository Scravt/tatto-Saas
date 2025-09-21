"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Download, Save, RefreshCw, Wand2 } from "lucide-react"

const tattooStyles = [
  "Traditional",
  "Neo-Traditional",
  "Realism",
  "Black & Grey",
  "Fine Line",
  "Minimalist",
  "Watercolor",
  "Geometric",
  "Mandala",
  "Dotwork",
  "Tribal",
  "Japanese",
  "Biomechanical",
]

const bodyPlacements = [
  "Forearm",
  "Upper Arm",
  "Shoulder",
  "Back",
  "Chest",
  "Leg",
  "Thigh",
  "Wrist",
  "Ankle",
  "Neck",
  "Hand",
  "Ribcage",
]

export default function AIGeneratorPage() {
  const [prompt, setPrompt] = useState("")
  const [style, setStyle] = useState("")
  const [placement, setPlacement] = useState("")
  const [size, setSize] = useState("")
  const [additionalNotes, setAdditionalNotes] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)

    // Simulate AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // For demo purposes, use a placeholder image
    setGeneratedImage("/geometric-mandala-tattoo-design.jpg")
    setIsGenerating(false)
  }

  const handleSaveDesign = () => {
    // In a real app, this would save to the database
    alert("Design saved to your portfolio!")
  }

  const handleDownload = () => {
    // In a real app, this would trigger a download
    alert("Design downloaded!")
  }

  const handleRegenerate = () => {
    setGeneratedImage(null)
    handleGenerate()
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary" />
          AI Design Generator
        </h1>
        <p className="text-muted-foreground">Create unique tattoo designs using artificial intelligence</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Design Parameters</CardTitle>
            <CardDescription>Describe your tattoo design and preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="prompt">Design Description *</Label>
              <Textarea
                id="prompt"
                placeholder="Describe the tattoo design you want to create (e.g., 'A majestic lion with flowing mane, surrounded by geometric patterns')"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="style">Style</Label>
                <Select value={style} onValueChange={setStyle}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select style" />
                  </SelectTrigger>
                  <SelectContent>
                    {tattooStyles.map((s) => (
                      <SelectItem key={s} value={s.toLowerCase()}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="placement">Body Placement</Label>
                <Select value={placement} onValueChange={setPlacement}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select placement" />
                  </SelectTrigger>
                  <SelectContent>
                    {bodyPlacements.map((p) => (
                      <SelectItem key={p} value={p.toLowerCase()}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="size">Size</Label>
              <Select value={size} onValueChange={setSize}>
                <SelectTrigger>
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small (2-4 inches)</SelectItem>
                  <SelectItem value="medium">Medium (4-8 inches)</SelectItem>
                  <SelectItem value="large">Large (8+ inches)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                placeholder="Any specific details, colors, or elements to include/avoid"
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                rows={2}
              />
            </div>

            <Button onClick={handleGenerate} disabled={!prompt.trim() || isGenerating} className="w-full">
              {isGenerating ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Generating Design...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Design
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Generated Result */}
        <Card>
          <CardHeader>
            <CardTitle>Generated Design</CardTitle>
            <CardDescription>Your AI-generated tattoo design will appear here</CardDescription>
          </CardHeader>
          <CardContent>
            {isGenerating ? (
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Generating your design...</p>
                </div>
              </div>
            ) : generatedImage ? (
              <div className="space-y-4">
                <div className="aspect-square overflow-hidden rounded-lg border">
                  <img
                    src={generatedImage || "/placeholder.svg"}
                    alt="Generated tattoo design"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Design Details</h4>
                  <div className="flex flex-wrap gap-2">
                    {style && <Badge variant="secondary">{style}</Badge>}
                    {placement && <Badge variant="secondary">{placement}</Badge>}
                    {size && <Badge variant="secondary">{size}</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{prompt}</p>
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleSaveDesign} className="flex-1">
                    <Save className="mr-2 h-4 w-4" />
                    Save to Portfolio
                  </Button>
                  <Button variant="outline" onClick={handleDownload}>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                  <Button variant="outline" onClick={handleRegenerate}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Regenerate
                  </Button>
                </div>
              </div>
            ) : (
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Sparkles className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Enter a design description and click generate</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tips and Examples */}
      <Card>
        <CardHeader>
          <CardTitle>Tips for Better Results</CardTitle>
          <CardDescription>Get the most out of the AI generator</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="font-medium mb-2">Writing Good Prompts</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Be specific about elements you want</li>
                <li>• Mention composition and layout</li>
                <li>• Include mood and atmosphere</li>
                <li>• Specify line weight preferences</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Example Prompts</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• "Minimalist mountain range with geometric sun"</li>
                <li>• "Traditional rose with thorny stem and leaves"</li>
                <li>• "Realistic wolf portrait with piercing eyes"</li>
                <li>• "Sacred geometry mandala with intricate patterns"</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
