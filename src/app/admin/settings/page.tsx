"use client";
// Client Component: needs tab state management

import { useState } from "react";
import { Settings, User, Bell, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { updateSiteSettings, updateAccountProfile } from "@/app/actions/settings";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const tabs = [
  { id: "general", label: "General", icon: Settings },
  { id: "account", label: "Account", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const router = useRouter();

  const handleSaveGeneral = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      site_name: formData.get("site_name") as string,
      site_tagline: formData.get("site_tagline") as string,
      contact_email: formData.get("contact_email") as string,
      contact_phone: formData.get("contact_phone") as string,
      contact_address: formData.get("contact_address") as string,
      currency: formData.get("currency") as string,
      timezone: formData.get("timezone") as string,
    };

    const result = await updateSiteSettings(data);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success("Settings updated successfully!");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-dark-400 mt-1">Manage your platform settings and preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <div className="w-56 shrink-0 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-3 w-full rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "bg-primary/10 text-primary"
                  : "text-dark-400 hover:text-white hover:bg-surface-light"
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === "general" && (
            <form onSubmit={handleSaveGeneral} className="space-y-6">
              {/* Site Identity */}
              <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">Site Identity</h2>
                <Input label="Site Name" name="site_name" defaultValue="HerbalWisdom" id="site-name" required />
                <Input
                  label="Tagline"
                  name="site_tagline"
                  defaultValue="Nature's Wisdom for Your Wellbeing"
                  id="site-tagline"
                />
              </div>

              {/* Contact Details */}
              <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">Contact Details</h2>
                <Input label="Email" name="contact_email" type="email" placeholder="admin@herbalwisdom.com" id="contact-email" />
                <Input label="Phone" name="contact_phone" type="tel" placeholder="+1 (555) 000-0000" id="contact-phone" />
                <Textarea label="Address" name="contact_address" placeholder="123 Green Lane, Herbville" id="contact-address" />
              </div>

              {/* Regional Preferences */}
              <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">Regional Preferences</h2>
                <Input label="Currency" name="currency" defaultValue="USD" id="currency" required />
                <Input label="Timezone" name="timezone" defaultValue="UTC" id="timezone" required />
              </div>

              <Button type="submit">Save Changes</Button>
            </form>
          )}

          {activeTab === "account" && (
            <div className="space-y-6">
              <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">Profile Information</h2>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">DG</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">Dr. Green</p>
                    <p className="text-sm text-dark-400">Super Admin</p>
                  </div>
                </div>
                <Input label="Full Name" defaultValue="Dr. Green" id="full-name" />
                <Input label="Email" type="email" defaultValue="dr.green@herbalwisdom.com" id="account-email" />
              </div>
              <Button>Update Profile</Button>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-6">
              <h2 className="text-lg font-semibold text-white">Notification Preferences</h2>
              {[
                { label: "Email notifications for new users", enabled: true },
                { label: "Email notifications for new reviews", enabled: true },
                { label: "Push notifications for system alerts", enabled: false },
                { label: "Weekly digest summary", enabled: true },
              ].map((pref) => (
                <div
                  key={pref.label}
                  className="flex items-center justify-between py-3 border-b border-surface-border last:border-0"
                >
                  <span className="text-sm text-dark-200">{pref.label}</span>
                  <div
                    className={cn(
                      "relative h-6 w-11 rounded-full transition-colors cursor-pointer",
                      pref.enabled ? "bg-primary" : "bg-surface-lighter"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
                        pref.enabled ? "translate-x-5" : "translate-x-0.5"
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">Change Password</h2>
                <Input label="Current Password" type="password" placeholder="••••••••" id="current-pw" />
                <Input label="New Password" type="password" placeholder="••••••••" id="new-pw" />
                <Input label="Confirm New Password" type="password" placeholder="••••••••" id="confirm-pw" />
              </div>
              <Button>Update Password</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

