"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";
import Link from "next/link";

const settingsFormSchema = z.object({
  emailNotifications: z.boolean().default(true).optional(),
  marketingEmails: z.boolean().default(false).optional(),
  securityEmails: z.boolean().default(true).optional(),
});

type SettingsFormValues = z.infer<typeof settingsFormSchema>;

const defaultValues: Partial<SettingsFormValues> = {
  emailNotifications: true,
  marketingEmails: false,
  securityEmails: true,
};

export default function SettingsPage() {
  const { control, handleSubmit } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues,
  });

  function onSubmit(data: SettingsFormValues) {
    console.log(data);
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Preferences</h1>
        <p className="text-muted-foreground mt-1">Manage your application preferences and notifications.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="md:w-1/4">
          <nav className="flex space-x-2 md:flex-col md:space-x-0 md:space-y-1">
            <Link href="/profile" className="hover:bg-muted/50 px-3 py-2 rounded-md font-medium text-sm text-muted-foreground transition-colors">
              Profile
            </Link>
            <Link href="/settings" className="bg-muted px-3 py-2 rounded-md font-medium text-sm text-foreground">
              Preferences
            </Link>
            <Link href="#" className="hover:bg-muted/50 px-3 py-2 rounded-md font-medium text-sm text-muted-foreground transition-colors">
              Billing
            </Link>
          </nav>
        </aside>

        <div className="md:w-3/4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>
                Configure how you receive notifications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="space-y-4">
                  
                  <Controller
                    name="emailNotifications"
                    control={control}
                    render={({ field }) => (
                      <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <Label className="text-base">Email Notifications</Label>
                          <p className="text-[0.8rem] text-muted-foreground">Receive emails about your account activity.</p>
                        </div>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </div>
                    )}
                  />

                  <Controller
                    name="marketingEmails"
                    control={control}
                    render={({ field }) => (
                      <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <Label className="text-base">Marketing Emails</Label>
                          <p className="text-[0.8rem] text-muted-foreground">Receive emails about new products, features, and more.</p>
                        </div>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </div>
                    )}
                  />

                  <Controller
                    name="securityEmails"
                    control={control}
                    render={({ field }) => (
                      <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <Label className="text-base">Security Emails</Label>
                          <p className="text-[0.8rem] text-muted-foreground">Receive emails about your account security.</p>
                        </div>
                        <Switch checked={field.value} onCheckedChange={field.onChange} disabled aria-readonly />
                      </div>
                    )}
                  />

                </div>
                <Button type="submit" className="gap-2">
                  <Save className="w-4 h-4" />
                  Save preferences
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
