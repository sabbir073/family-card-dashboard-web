"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  User,
  MapPin,
  UsersRound,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

const steps = [
  { id: 1, label: "Personal Info", icon: User },
  { id: 2, label: "Location", icon: MapPin },
  { id: 3, label: "Family Details", icon: UsersRound },
  { id: 4, label: "Verification", icon: ShieldCheck },
];

const districts = [
  "Dhaka",
  "Chittagong",
  "Rajshahi",
  "Khulna",
  "Barisal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

const upazilasByDistrict: Record<string, string[]> = {
  Dhaka: ["Savar", "Dhamrai", "Keraniganj", "Nawabganj", "Dohar"],
  Chittagong: ["Sitakunda", "Mirsharai", "Patiya", "Anwara", "Boalkhali"],
  Rajshahi: ["Paba", "Godagari", "Tanore", "Mohanpur", "Bagmara"],
  Khulna: ["Dacope", "Dumuria", "Batiaghata", "Koyra", "Paikgachha"],
  Barisal: ["Bakerganj", "Babuganj", "Wazirpur", "Banaripara", "Agailjhara"],
  Sylhet: ["Bishwanath", "Golapganj", "Jaintiapur", "Kanaighat", "Companiganj"],
  Rangpur: ["Gangachara", "Kaunia", "Badarganj", "Mithapukur", "Pirganj"],
  Mymensingh: ["Trishal", "Bhaluka", "Gaffargaon", "Muktagachha", "Fulbaria"],
};

export default function RegistrationPage() {
  const t = useTranslation("common");
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedGender, setSelectedGender] = useState("");

  const availableUpazilas = selectedDistrict
    ? upazilasByDistrict[selectedDistrict] || []
    : [];

  return (
    <div className="space-y-6">
      {/* Premium Gradient Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1e3a5f] to-[#006a4e] p-8 text-white">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-4 right-20 h-20 w-20 rounded-full bg-white/5" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <User className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Beneficiary Registration</h1>
          <p className="text-white/70 mt-1">
            Register a new beneficiary into the Family Card 2.0 program
          </p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-between max-w-3xl mx-auto">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                  currentStep >= step.id
                    ? "bg-[#006a4e] border-[#006a4e] text-white shadow-lg shadow-[#006a4e]/30"
                    : "border-gray-300 text-gray-400 bg-white"
                }`}
              >
                <step.icon className="h-5 w-5" />
              </div>
              <span
                className={`text-xs mt-2 font-medium ${
                  currentStep >= step.id ? "text-[#006a4e]" : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-16 sm:w-24 h-0.5 mx-2 mt-[-16px] rounded-full transition-colors duration-500 ${
                  currentStep > step.id ? "bg-[#006a4e]" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <Card className="max-w-3xl mx-auto rounded-2xl shadow-lg border-0 overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-transparent">
          <CardTitle className="text-[#1e3a5f] flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#1e3a5f]/10">
              {(() => { const StepIcon = steps[currentStep - 1].icon; return <StepIcon className="h-4 w-4 text-[#1e3a5f]" />; })()}
            </div>
            Step {currentStep}: {steps[currentStep - 1].label}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name (English) <span className="text-red-500">*</span>
                  </label>
                  <Input placeholder="Enter full name in English" className="rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name (Bangla) <span className="text-red-500">*</span>
                  </label>
                  <Input placeholder="বাংলায় পূর্ণ নাম লিখুন" className="rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    NID Number <span className="text-red-500">*</span>
                  </label>
                  <Input placeholder="13 or 17 digit NID number" type="text" maxLength={17} className="rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <Input placeholder="01XXXXXXXXX" type="tel" maxLength={11} className="rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <Input type="date" className="rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-3 mt-1">
                    {["Male", "Female", "Other"].map((gender) => (
                      <Button
                        key={gender}
                        variant={selectedGender === gender ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedGender(gender)}
                        className={`rounded-xl ${
                          selectedGender === gender
                            ? "bg-[#1e3a5f] hover:bg-[#162d4a] text-white"
                            : ""
                        }`}
                      >
                        {gender}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Father / Husband Name
                </label>
                <Input placeholder="Enter father's or husband's name" className="rounded-xl" />
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Division <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#006a4e]">
                    <option value="">Select Division</option>
                    <option value="dhaka">Dhaka</option>
                    <option value="chittagong">Chittagong</option>
                    <option value="rajshahi">Rajshahi</option>
                    <option value="khulna">Khulna</option>
                    <option value="barisal">Barisal</option>
                    <option value="sylhet">Sylhet</option>
                    <option value="rangpur">Rangpur</option>
                    <option value="mymensingh">Mymensingh</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    District <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#006a4e]"
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                  >
                    <option value="">Select District</option>
                    {districts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upazila <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#006a4e]"
                    disabled={!selectedDistrict}
                  >
                    <option value="">
                      {selectedDistrict ? "Select Upazila" : "Select District first"}
                    </option>
                    {availableUpazilas.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Union / Ward
                  </label>
                  <Input placeholder="Enter union or ward name" className="rounded-xl" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Address <span className="text-red-500">*</span>
                </label>
                <Input placeholder="House/Holding, Village/Road, Post Office" className="rounded-xl" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  GPS Coordinates (auto-captured)
                </label>
                <div className="flex gap-3">
                  <Input placeholder="Latitude" disabled value="23.8103" className="rounded-xl" />
                  <Input placeholder="Longitude" disabled value="90.4125" className="rounded-xl" />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  GPS coordinates are captured automatically during field registration
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Family Details */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Total Family Members <span className="text-red-500">*</span>
                  </label>
                  <Input type="number" placeholder="Number of family members" min={1} max={20} className="rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Children (Under 18)
                  </label>
                  <Input type="number" placeholder="Number of children" min={0} max={15} className="rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Household Monthly Income Range <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#006a4e]">
                    <option value="">Select Income Range</option>
                    <option value="0-3000">Below 3,000 BDT</option>
                    <option value="3000-5000">3,000 - 5,000 BDT</option>
                    <option value="5000-8000">5,000 - 8,000 BDT</option>
                    <option value="8000-12000">8,000 - 12,000 BDT</option>
                    <option value="12000-above">Above 12,000 BDT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Primary Income Source
                  </label>
                  <select className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#006a4e]">
                    <option value="">Select Source</option>
                    <option value="agriculture">Agriculture</option>
                    <option value="day-labor">Day Labor</option>
                    <option value="small-business">Small Business</option>
                    <option value="rickshaw">Rickshaw / Transport</option>
                    <option value="garments">Garments Worker</option>
                    <option value="fishing">Fishing</option>
                    <option value="none">No Regular Income</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Elderly Members (60+)
                  </label>
                  <Input type="number" placeholder="0" min={0} max={10} className="rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Disabled Members
                  </label>
                  <Input type="number" placeholder="0" min={0} max={10} className="rounded-xl" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Land Ownership
                </label>
                <select className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#006a4e]">
                  <option value="">Select</option>
                  <option value="landless">Landless</option>
                  <option value="below-50">Below 50 decimals</option>
                  <option value="50-100">50 - 100 decimals</option>
                  <option value="above-100">Above 100 decimals</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Housing Type
                </label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {["Kutcha", "Semi-Pucca", "Pucca", "Tin-Shed", "Homeless"].map((type) => (
                    <Button key={type} variant="outline" size="sm" className="rounded-xl">
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Verification */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div className="bg-gradient-to-r from-blue-50 to-blue-50/30 border border-blue-200 rounded-2xl p-4">
                <h3 className="font-semibold text-[#1e3a5f] mb-2">
                  Verification Requirements
                </h3>
                <p className="text-sm text-gray-600">
                  The following documents and verifications are required to complete registration.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-2xl hover:bg-[#1e3a5f]/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-2xl bg-green-100 flex items-center justify-center">
                      <ShieldCheck className="h-4 w-4 text-green-700" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">NID Verification</p>
                      <p className="text-xs text-gray-500">
                        Verified against national NID database
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800 rounded-full">Verified</Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-2xl hover:bg-[#1e3a5f]/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-2xl bg-yellow-100 flex items-center justify-center">
                      <User className="h-4 w-4 text-yellow-700" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Face Match (Photo vs NID)</p>
                      <p className="text-xs text-gray-500">
                        AI-powered facial recognition matching
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800 rounded-full">Pending</Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-2xl hover:bg-[#1e3a5f]/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-2xl bg-yellow-100 flex items-center justify-center">
                      <MapPin className="h-4 w-4 text-yellow-700" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Geo-Verification</p>
                      <p className="text-xs text-gray-500">
                        GPS location matches registered address
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800 rounded-full">Pending</Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-2xl hover:bg-[#1e3a5f]/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-2xl bg-gray-100 flex items-center justify-center">
                      <UsersRound className="h-4 w-4 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Deduplication Check</p>
                      <p className="text-xs text-gray-500">
                        No duplicate records found in system
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-gray-100 text-gray-600 rounded-full">Not Started</Badge>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Field Officer Notes
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-2xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#006a4e] min-h-[80px]"
                  placeholder="Add any observations or notes from the field visit..."
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="rounded-xl"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>

            {currentStep < 4 ? (
              <Button
                onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
                className="bg-[#1e3a5f] hover:bg-[#162d4a] text-white rounded-xl"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            ) : (
              <Button className="bg-[#006a4e] hover:bg-[#005a3e] text-white px-8 rounded-xl">
                Submit Registration
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
