"use client"

import { useLandStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, MapPin, Users, TrendingUp } from "lucide-react"

export default function Dashboard() {
  const { documents, upazilas } = useLandStore()

  const upazilaStats = upazilas.map((u) => ({
    name: u,
    count: documents.filter((doc) => doc.upazila === u).length,
  }))

  const totalFiles = documents.reduce((sum, doc) => sum + (doc.files?.length || 0), 0)

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
          Dashboard Overview
        </h1>
        <p className="text-base text-muted-foreground">
          Comprehensive view of your land document records and regional distribution.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-primary shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Documents</CardTitle>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{documents.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Registered records</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Files</CardTitle>
            <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-secondary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{totalFiles}</div>
            <p className="text-xs text-muted-foreground mt-1">Uploaded PDFs</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Upazilas</CardTitle>
            <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{upazilas.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Registered regions</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-chart-4 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Unique Owners</CardTitle>
            <div className="h-10 w-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
              <Users className="h-5 w-5 text-chart-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{new Set(documents.flatMap((d) => d.owners)).size}</div>
            <p className="text-xs text-muted-foreground mt-1">Property holders</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Regional Distribution</h2>
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {upazilaStats.length > 0 ? (
            upazilaStats.map((stat) => (
              <Card
                key={stat.name}
                className="group hover:border-primary hover:shadow-lg transition-all duration-200 overflow-hidden"
              >
                <div className="h-1.5 bg-gradient-to-r from-primary to-secondary" />
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-lg font-semibold text-foreground">{stat.name}</CardTitle>
                  <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold">
                    {stat.count}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    <span>{stat.count === 1 ? "Document" : "Documents"} registered</span>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="col-span-full">
              <CardContent className="py-12 text-center">
                <MapPin className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-muted-foreground">No upazilas registered yet. Add locations to get started.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
