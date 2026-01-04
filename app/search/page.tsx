"use client"

import { useState, Suspense } from "react"
import { useLandStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, FileDown, ExternalLink, FileText, Download, FolderSearch } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

function SearchContent() {
  const { documents, upazilas, moujas } = useLandStore()

  const [filters, setFilters] = useState({
    upazila: "all",
    mouja: "all",
    query: "",
  })

  const safeDocs = Array.isArray(documents) ? documents : []

  const filteredDocs = safeDocs.filter((doc) => {
    if (!doc) return false

    const matchesUpazila = filters.upazila === "all" || doc.upazila === filters.upazila
    const matchesMouja = filters.mouja === "all" || doc.mouja === filters.mouja

    const query = filters.query.toLowerCase()
    const matchesQuery =
      (Array.isArray(doc.owners) && doc.owners.some((o) => o.toLowerCase().includes(query))) ||
      doc.khatianNo?.includes(filters.query) ||
      doc.dagNo?.includes(filters.query)

    return matchesUpazila && matchesMouja && matchesQuery
  })

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">Records Search</h1>
          <p className="text-base text-muted-foreground">
            Filter and find land documents instantly from the secure archive.
          </p>
        </div>
        <Button variant="outline" className="shadow-sm bg-transparent border-primary/20 hover:bg-primary/5 h-11">
          <FileDown className="mr-2 h-4 w-4" /> Export Results
        </Button>
      </div>

      <Card className="shadow-md border-2 border-primary/20 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="font-semibold text-sm">Upazila (উপজেলা)</Label>
              <Select onValueChange={(v) => setFilters((p) => ({ ...p, upazila: v, mouja: "all" }))}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="All Upazilas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Upazilas</SelectItem>
                  {upazilas.map((u) => (
                    <SelectItem key={u} value={u}>
                      {u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="font-semibold text-sm">Mouja (মৌজা)</Label>
              <Select
                disabled={filters.upazila === "all"}
                onValueChange={(v) => setFilters((p) => ({ ...p, mouja: v }))}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="All Moujas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Moujas</SelectItem>
                  {(moujas[filters.upazila] || []).map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="font-semibold text-sm">Search Details</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Owner, Khatian or Dag No..."
                  className="pl-10 h-11"
                  value={filters.query}
                  onChange={(e) => setFilters((p) => ({ ...p, query: e.target.value }))}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-xl border-2 border-primary/10 bg-card shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50 border-b-2">
              <TableRow>
                <TableHead className="font-bold py-4">Upazila / Mouja</TableHead>
                <TableHead className="font-bold py-4">Khatian / Dag</TableHead>
                <TableHead className="font-bold py-4">Owner Name(s)</TableHead>
                <TableHead className="text-right font-bold py-4 pr-6">Files & Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocs.length > 0 ? (
                filteredDocs.map((doc) => (
                  <TableRow
                    key={doc.id}
                    className="hover:bg-primary/[0.02] transition-colors border-b last:border-0 group"
                  >
                    <TableCell className="py-5">
                      <div className="font-bold text-primary text-base group-hover:translate-x-0.5 transition-transform">
                        {doc.upazila}
                      </div>
                      <div className="text-sm text-muted-foreground font-medium">{doc.mouja}</div>
                    </TableCell>
                    <TableCell className="py-5">
                      <div className="flex flex-col gap-1">
                        <Badge variant="outline" className="w-fit font-mono text-xs bg-muted/50">
                          K: {doc.khatianNo}
                        </Badge>
                        <Badge variant="outline" className="w-fit font-mono text-xs bg-muted/50">
                          D: {doc.dagNo}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="py-5">
                      <div className="flex flex-wrap gap-2 max-w-[320px]">
                        {doc.owners.map((o) => (
                          <Badge
                            key={o}
                            variant="secondary"
                            className="text-xs font-bold py-1 px-2.5 bg-primary/10 text-primary border-none shadow-sm hover:bg-primary/20 transition-colors"
                          >
                            {o}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right py-5 pr-6">
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-9 gap-2 border-primary/30 hover:bg-primary/10 bg-transparent font-semibold shadow-sm"
                            >
                              <FileText className="h-4 w-4 text-primary" />
                              View Files ({(() => {
                                if (Array.isArray(doc.files) && doc.files.length > 0) return doc.files.length
                                // @ts-ignore
                                if (doc.fileUrl) return 1
                                return 0
                              })()})
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl border-2 shadow-2xl rounded-2xl">
                            <DialogHeader>
                              <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                                <FolderSearch className="h-6 w-6 text-primary" />
                                Records for Khatian: {doc.khatianNo}
                              </DialogTitle>
                            </DialogHeader>
                            {/* ... existing dialog content ... */}
                            <div className="grid gap-3 mt-4">
                              {Array.isArray(doc.files) && doc.files.length > 0 ? (
                                doc.files.map((file) => (
                                  <div
                                    key={file.id}
                                    className="flex items-center justify-between p-4 rounded-xl border-2 border-primary/10 bg-muted/30 group hover:border-primary/30 hover:bg-muted/50 transition-all shadow-sm"
                                  >
                                    <div className="flex items-center gap-4">
                                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                                        <FileText className="h-6 w-6" />
                                      </div>
                                      <div>
                                        <p className="font-bold text-sm text-foreground">{file.name}</p>
                                        <p className="text-xs text-muted-foreground font-medium">
                                          {(file.size / 1024 / 1024).toFixed(2)} MB • PDF Document
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex gap-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-9 font-bold border-primary/20 bg-transparent"
                                        asChild
                                      >
                                        <a href={file.url} target="_blank" rel="noopener noreferrer">
                                          <ExternalLink className="h-4 w-4 mr-2" />
                                          Preview
                                        </a>
                                      </Button>
                                      <Button size="sm" className="h-9 font-bold shadow-md" asChild>
                                        <a href={file.url} download={file.name}>
                                          <Download className="h-4 w-4 mr-2" />
                                          Download
                                        </a>
                                      </Button>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                // ... existing fallback ...
                                <div className="text-center py-12 rounded-xl border-2 border-dashed">
                                  <FileText className="h-12 w-12 mx-auto text-muted-foreground/30 mb-3" />
                                  <p className="text-muted-foreground font-medium">No files attached to this record.</p>
                                </div>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-48 text-center text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="h-10 w-10 text-muted-foreground/30" />
                      <p className="font-medium">No records found matching your criteria.</p>
                      <p className="text-xs">Try adjusting your filters or search query.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading Search...</div>}>
      <SearchContent />
    </Suspense>
  )
}
