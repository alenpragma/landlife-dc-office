"use client"

import { useState } from "react"
import { useLandStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, ListTree, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function LocationsPage() {
  const { toast } = useToast()
  const { upazilas, moujas, addUpazila, addMouja } = useLandStore()

  const [newUpazila, setNewUpazila] = useState("")
  const [selectedUpazila, setSelectedUpazila] = useState("")
  const [newMouja, setNewMouja] = useState("")

  const handleAddUpazila = () => {
    if (!newUpazila.trim()) return
    addUpazila(newUpazila)
    setNewUpazila("")
    toast({ title: "Region Added", description: `${newUpazila} has been registered.` })
  }

  const handleAddMouja = () => {
    if (!selectedUpazila || !newMouja.trim()) return
    addMouja(selectedUpazila, newMouja)
    setNewMouja("")
    toast({ title: "Sub-region Added", description: `${newMouja} added to ${selectedUpazila}.` })
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">Manage Locations</h1>
        <p className="text-base text-muted-foreground">Configure administrative boundaries for document sorting.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        <Card className="border-2 border-primary/20 shadow-md hover:shadow-lg transition-all overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-primary to-secondary" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <span>Add Upazila</span>
            </CardTitle>
            <CardDescription>Register a new Upazila (district subdivision).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="font-medium">Upazila Name</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="e.g. Gazipur"
                  className="h-11"
                  value={newUpazila}
                  onChange={(e) => setNewUpazila(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddUpazila()}
                />
                <Button onClick={handleAddUpazila} className="h-11 px-6 font-semibold">
                  Add
                </Button>
              </div>
            </div>
            <div className="pt-4">
              <Label className="text-xs uppercase text-muted-foreground font-bold tracking-wider mb-3 block">
                Existing Upazilas ({upazilas.length})
              </Label>
              <div className="flex flex-wrap gap-2">
                {upazilas.length > 0 ? (
                  upazilas.map((u) => (
                    <div
                      key={u}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20 text-sm font-medium"
                    >
                      <Check className="h-3.5 w-3.5" /> {u}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground italic">No upazilas added yet.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-primary/20 shadow-md hover:shadow-lg transition-all overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-secondary to-accent" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-accent/10 flex items-center justify-center">
                <ListTree className="h-5 w-5 text-accent" />
              </div>
              <span>Add Mouja</span>
            </CardTitle>
            <CardDescription>Add specific Moujas within a selected Upazila.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="font-medium">Select Parent Upazila</Label>
              <Select onValueChange={setSelectedUpazila}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Choose Upazila" />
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
              <Label className="font-medium">Mouja Name</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="e.g. Ward 01"
                  className="h-11"
                  value={newMouja}
                  disabled={!selectedUpazila}
                  onChange={(e) => setNewMouja(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddMouja()}
                />
                <Button onClick={handleAddMouja} disabled={!selectedUpazila} className="h-11 px-6 font-semibold">
                  Add
                </Button>
              </div>
            </div>
            {selectedUpazila && (
              <div className="pt-4">
                <Label className="text-xs uppercase text-muted-foreground font-bold tracking-wider mb-3 block">
                  Moujas in {selectedUpazila} ({(moujas[selectedUpazila] || []).length})
                </Label>
                <div className="flex flex-wrap gap-2">
                  {(moujas[selectedUpazila] || []).length > 0 ? (
                    (moujas[selectedUpazila] || []).map((m) => (
                      <div
                        key={m}
                        className="px-3 py-1.5 rounded-lg bg-accent/10 text-accent border border-accent/20 text-sm font-medium"
                      >
                        {m}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground italic">No moujas added yet.</p>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
