"use client"

import type React from "react"

import { useState } from "react"
import { useLandStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Plus, X, UploadCloud, FileIcon, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export default function UploadPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { upazilas, moujas, addDocument } = useLandStore()

  const [formData, setFormData] = useState({
    upazila: "",
    mouja: "",
    khatianNo: "",
    dagNo: "",
    owners: [""],
  })
  const [files, setFiles] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddOwner = () => setFormData((prev) => ({ ...prev, owners: [...prev.owners, ""] }))
  const handleRemoveOwner = (index: number) =>
    setFormData((prev) => ({
      ...prev,
      owners: prev.owners.filter((_, i) => i !== index),
    }))
  const handleOwnerChange = (index: number, value: string) => {
    const newOwners = [...formData.owners]
    newOwners[index] = value
    setFormData((prev) => ({ ...prev, owners: newOwners }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (files.length === 0 || !formData.upazila || !formData.mouja) return

    setIsSubmitting(true)
    setTimeout(() => {
      addDocument({
        ...formData,
        owners: formData.owners.filter((o) => o.trim() !== ""),
        files: files.map((file) => ({
          id: Math.random().toString(36).substring(7),
          name: file.name,
          url: URL.createObjectURL(file),
          size: file.size,
        })),
      })
      toast({
        title: "Success",
        description: "Land documents uploaded successfully.",
      })
      router.push("/")
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-primary">Upload Document</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Register new land documents to the secure archive. Please ensure all data is accurate before saving.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm ring-1 ring-primary/10 overflow-hidden">
              <CardHeader className="border-b bg-primary/5 pb-4">
                <CardTitle className="text-xl font-bold flex items-center gap-2 text-primary">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-sm">01</span>
                  </div>
                  Location Details
                </CardTitle>
                <CardDescription>Select the administrative region for this document.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 pt-6">
                <div className="space-y-2">
                  <Label className="font-medium">Upazila (উপজেলা)</Label>
                  <Select onValueChange={(val) => setFormData((p) => ({ ...p, upazila: val, mouja: "" }))}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select Upazila" />
                    </SelectTrigger>
                    <SelectContent>
                      {upazilas.map((u) => (
                        <SelectItem key={u} value={u}>
                          {u}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="font-medium">Mouja (মৌজা)</Label>
                  <Select
                    disabled={!formData.upazila}
                    onValueChange={(val) => setFormData((p) => ({ ...p, mouja: val }))}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select Mouja" />
                    </SelectTrigger>
                    <SelectContent>
                      {(moujas[formData.upazila] || []).map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm ring-1 ring-primary/10 overflow-hidden">
              <CardHeader className="border-b bg-primary/5 pb-4">
                <CardTitle className="text-xl font-bold flex items-center gap-2 text-primary">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-sm">02</span>
                  </div>
                  Land Records
                </CardTitle>
                <CardDescription>Enter identification numbers and owner details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-medium">Khatian No (খতিয়ান নং)</Label>
                    <Input
                      required
                      placeholder="e.g. 1234"
                      className="h-11 bg-background"
                      value={formData.khatianNo}
                      onChange={(e) => setFormData((p) => ({ ...p, khatianNo: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-medium">Dag No (দাগ নং)</Label>
                    <Input
                      required
                      placeholder="e.g. 5678"
                      className="h-11 bg-background"
                      value={formData.dagNo}
                      onChange={(e) => setFormData((p) => ({ ...p, dagNo: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="font-bold text-base text-primary">Owner Name(s)</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleAddOwner}
                      className="h-8 border-primary/20 hover:bg-primary/5 text-primary bg-transparent"
                    >
                      <Plus className="h-3.5 w-3.5 mr-1.5" /> Add Another
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {formData.owners.map((owner, idx) => (
                      <div key={idx} className="flex gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
                        <Input
                          required
                          placeholder={`Enter full name of owner ${idx + 1}`}
                          className="h-11 bg-background"
                          value={owner}
                          onChange={(e) => handleOwnerChange(idx, e.target.value)}
                        />
                        {idx > 0 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-11 w-11 text-destructive"
                            onClick={() => handleRemoveOwner(idx)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm ring-1 ring-primary/10 overflow-hidden h-full flex flex-col">
              <CardHeader className="border-b bg-primary/5 pb-4">
                <CardTitle className="text-xl font-bold flex items-center gap-2 text-primary">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-sm">03</span>
                  </div>
                  Document Scans
                </CardTitle>
                <CardDescription>Upload multiple high-quality PDF scans of the papers.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 flex-1 flex flex-col space-y-6">
                <div className="relative group flex-shrink-0">
                  <Input
                    type="file"
                    accept=".pdf"
                    multiple
                    onChange={(e) => {
                      const newFiles = Array.from(e.target.files || [])
                      setFiles((prev) => [...prev, ...newFiles])
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed rounded-2xl p-10 text-center transition-all group-hover:border-primary group-hover:bg-primary/[0.02] border-muted-foreground/20">
                    <div className="flex flex-col items-center">
                      <div className="h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                        <UploadCloud className="h-8 w-8 text-primary/60 group-hover:text-primary transition-colors" />
                      </div>
                      <p className="font-bold text-lg text-foreground">Drop PDFs here</p>
                      <p className="text-sm text-muted-foreground mt-1 max-w-[200px]">
                        Support for multiple PDF files up to 10MB each.
                      </p>
                    </div>
                  </div>
                </div>

                {files.length > 0 && (
                  <div className="space-y-3 flex-1 overflow-auto max-h-[400px] pr-2 custom-scrollbar">
                    <div className="flex items-center justify-between sticky top-0 bg-card/50 backdrop-blur-sm py-1 z-10">
                      <p className="text-sm font-bold text-primary">Selected Files ({files.length})</p>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-destructive hover:bg-destructive/10"
                        onClick={() => setFiles([])}
                      >
                        Clear All
                      </Button>
                    </div>
                    <div className="grid gap-2">
                      {files.map((file, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 rounded-xl bg-background border shadow-sm hover:border-primary/30 hover:shadow-md transition-all animate-in zoom-in-95 duration-200"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <FileIcon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex flex-col min-w-0 flex-1">
                              <span className="text-sm font-medium truncate">{file.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                              </span>
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 text-destructive hover:bg-destructive/10 flex-shrink-0"
                            onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="pt-4 sticky bottom-6 z-20">
          <Button
            type="submit"
            className="w-full h-16 text-lg font-extrabold shadow-2xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all bg-primary text-primary-foreground rounded-2xl"
            disabled={files.length === 0 || isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-3">
                <div className="h-5 w-5 border-2 border-t-transparent border-primary-foreground rounded-full animate-spin" />
                Processing Records...
              </div>
            ) : (
              "Complete Registration"
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
