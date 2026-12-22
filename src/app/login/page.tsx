import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getSetting } from "@/lib/data";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Login Admin",
};

export default async function LoginPage() {
  const session = await getAdminSession();
  if (session.authenticated) {
    redirect("/admin");
  }
  const { data: setting } = await getSetting();

  return (
    <LoginForm
      companyName={setting.companyName}
      logoUrl={setting.logoUrl}
    />
  );
}
