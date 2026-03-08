"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Save, ChevronRight, ChevronLeft, Plus, Trash2, Send } from "lucide-react";

interface MemberRow {
  name: string;
  relation: string;
  age: string;
  gender: string;
  nid: string;
}

export default function RegistrationFormPage() {
  const t = useTranslation("fieldOfficer");
  const tc = useTranslation("common");

  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [members, setMembers] = useState<MemberRow[]>([
    { name: "", relation: "Wife", age: "", gender: "Female", nid: "" },
  ]);

  const addMember = () => {
    setMembers([...members, { name: "", relation: "", age: "", gender: "", nid: "" }]);
  };

  const removeMember = (index: number) => {
    setMembers(members.filter((_, i) => i !== index));
  };

  const stepLabels = [
    t("headOfFamily", "Household Head"),
    t("familyMembers", "Members"),
    t("incomeInfo", "Income & Housing"),
    t("assetInfo", "Assets & Sanitation"),
    "Review & Submit",
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">{t("registrationForm", "Registration Form")}</h1>
        <p className="text-gray-500">{t("newRegistration", "New household registration")}</p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center gap-2">
        {stepLabels.map((label, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
              i + 1 === step ? "bg-[#1e3a5f] text-white" :
              i + 1 < step ? "bg-green-100 text-green-800" :
              "bg-gray-100 text-gray-500"
            }`}>
              <span className="font-semibold">{i + 1}</span>
              <span className="hidden md:inline">{label}</span>
            </div>
            {i < stepLabels.length - 1 && <ChevronRight className="h-4 w-4 text-gray-300" />}
          </div>
        ))}
      </div>

      {/* Step 1: Household Head */}
      {step === 1 && (
        <Card>
          <CardHeader><CardTitle>{t("headOfFamily", "Household Head Information")}</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{tc("name")} *</label>
                <Input placeholder="Full name as per NID" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">NID Number *</label>
                <Input placeholder="10 or 17 digit NID" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{tc("phone")} *</label>
                <Input placeholder="01XXXXXXXXX" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                <Input type="date" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                  <option value="">Select...</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{tc("address")} *</label>
                <Input placeholder="Full address" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Members */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{t("familyMembers", "Household Members")}</CardTitle>
              <Button variant="outline" size="sm" onClick={addMember}>
                <Plus className="h-4 w-4 mr-1" /> Add Member
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {members.map((member, i) => (
                <div key={i} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-medium text-sm">Member {i + 1}</p>
                    {members.length > 1 && (
                      <Button variant="ghost" size="sm" className="text-red-500" onClick={() => removeMember(i)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    <Input placeholder={tc("name")} defaultValue={member.name} />
                    <select className="h-10 rounded-md border border-gray-300 px-3 text-sm" defaultValue={member.relation}>
                      <option value="">Relation</option>
                      <option value="Wife">Wife</option>
                      <option value="Husband">Husband</option>
                      <option value="Son">Son</option>
                      <option value="Daughter">Daughter</option>
                      <option value="Father">Father</option>
                      <option value="Mother">Mother</option>
                      <option value="Other">Other</option>
                    </select>
                    <Input placeholder="Age" type="number" defaultValue={member.age} />
                    <select className="h-10 rounded-md border border-gray-300 px-3 text-sm" defaultValue={member.gender}>
                      <option value="">Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                    <Input placeholder="NID (if applicable)" defaultValue={member.nid} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Income & Housing */}
      {step === 3 && (
        <Card>
          <CardHeader><CardTitle>{t("incomeInfo", "Income & Housing")}</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Income (BDT) *</label>
                <Input placeholder="e.g., 8000" type="number" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Occupation *</label>
                <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                  <option value="">Select...</option>
                  <option value="day-laborer">Day Laborer</option>
                  <option value="farmer">Farmer</option>
                  <option value="fisherman">Fisherman</option>
                  <option value="rickshaw">Rickshaw/Van Puller</option>
                  <option value="garment">Garment Worker</option>
                  <option value="small-business">Small Business</option>
                  <option value="unemployed">Unemployed</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Housing Type *</label>
                <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                  <option value="">Select...</option>
                  <option value="kutcha">Kutcha (Bamboo/Mud)</option>
                  <option value="semi-pucca">Semi-pucca</option>
                  <option value="pucca">Pucca (Brick/Concrete)</option>
                  <option value="tin">Tin shed</option>
                  <option value="no-house">Homeless</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Land Ownership (decimals)</label>
                <Input placeholder="e.g., 0, 5, 33" type="number" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rooms in House</label>
                <Input placeholder="Number of rooms" type="number" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Electricity Access</label>
                <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="solar">Solar Only</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Assets & Sanitation */}
      {step === 4 && (
        <Card>
          <CardHeader><CardTitle>{t("assetInfo", "Assets & Sanitation")}</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Toilet Type *</label>
                <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                  <option value="">Select...</option>
                  <option value="sanitary">Sanitary (water-sealed)</option>
                  <option value="pit">Pit Latrine</option>
                  <option value="hanging">Hanging</option>
                  <option value="open">Open Defecation</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Drinking Water Source *</label>
                <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                  <option value="">Select...</option>
                  <option value="tubewell">Tube Well</option>
                  <option value="tap">Tap Water (WASA)</option>
                  <option value="pond">Pond/River</option>
                  <option value="rainwater">Rainwater</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Assets (check all that apply)</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {["Mobile Phone", "Television", "Refrigerator", "Motorcycle", "Bicycle", "Sewing Machine", "Livestock", "Fishing Net"].map((asset) => (
                    <label key={asset} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="rounded" />
                      {asset}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cooking Fuel</label>
                <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                  <option value="">Select...</option>
                  <option value="gas">Natural Gas</option>
                  <option value="lpg">LPG Cylinder</option>
                  <option value="wood">Wood/Biomass</option>
                  <option value="cow-dung">Cow Dung</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Disability in Household</label>
                <select className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm">
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 5: Review */}
      {step === 5 && (
        <Card>
          <CardHeader><CardTitle>Review & Submit</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-[#1e3a5f] mb-2">{t("headOfFamily")}</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p><span className="text-gray-500">{tc("name")}:</span> Habibur Rahman</p>
                  <p><span className="text-gray-500">NID:</span> 1987654321098</p>
                  <p><span className="text-gray-500">{tc("phone")}:</span> 01712345680</p>
                  <p><span className="text-gray-500">DOB:</span> 1987-03-15</p>
                </div>
              </div>
              <Separator />
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-[#006a4e] mb-2">{t("familyMembers")} (3)</h3>
                <p className="text-sm">Momena Begum (Wife, 32), Rasel (Son, 8), Rumi (Daughter, 5)</p>
              </div>
              <Separator />
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-semibold text-[#c8a951] mb-2">{t("incomeInfo")}</h3>
                <p className="text-sm">Monthly Income: ৳8,000 | Occupation: Day Laborer | Housing: Tin shed</p>
              </div>
              <Separator />
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-700 mb-2">{t("assetInfo")}</h3>
                <p className="text-sm">Toilet: Pit Latrine | Water: Tube Well | Assets: Mobile Phone, Bicycle</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>
          <ChevronLeft className="h-4 w-4 mr-1" />
          {tc("previous")}
        </Button>
        <div className="flex gap-2">
          <Button variant="outline">
            <Save className="h-4 w-4 mr-1" />
            Save Draft
          </Button>
          {step < totalSteps ? (
            <Button onClick={() => setStep(Math.min(totalSteps, step + 1))} className="bg-[#1e3a5f]">
              {tc("next")}
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button className="bg-[#006a4e] hover:bg-[#006a4e]/90">
              <Send className="h-4 w-4 mr-1" />
              {tc("submit")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
