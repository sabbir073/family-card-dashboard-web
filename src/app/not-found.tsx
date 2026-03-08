"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileQuestion, ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto">
            <FileQuestion className="h-10 w-10 text-[#1e3a5f]" />
          </div>

          <h1 className="text-6xl font-bold text-[#1e3a5f] mt-6">404</h1>

          <h2 className="text-xl font-semibold text-gray-800 mt-4">
            Page Not Found
          </h2>

          <p className="text-gray-500 mt-2">
            The page you are looking for does not exist or has been moved.
          </p>

          <p className="text-gray-400 mt-2 text-sm">
            আপনি যে পৃষ্ঠাটি খুঁজছেন তা পাওয়া যায়নি
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-6 justify-center">
            <Button variant="outline" onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
            <Link href="/">
              <Button className="bg-[#1e3a5f]">
                <Home className="h-4 w-4 mr-2" />
                Go Home
              </Button>
            </Link>
          </div>

          <p className="text-xs text-gray-400 mt-6">
            Family Card 2.0 - Ministry of Social Welfare
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
