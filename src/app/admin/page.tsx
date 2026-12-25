import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import {
  getIndustries,
  getLegalDocuments,
  getPosts,
  getProducts,
  getSetting,
} from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard",
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    redirect("/login");
  }

  const [{ data: setting }, industries, products, posts, legalDocs, userRows] =
    await Promise.all([
      getSetting(),
      getIndustries(),
      getProducts(),
      getPosts(),
      getLegalDocuments(false),
      prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isActive: true,
          createdAt: true,
        },
      }),
    ]);

  const users = userRows.map((u) => ({
    ...u,
    createdAt: u.createdAt.toISOString(),
  }));

  return (
    <AdminDashboard
      adminEmail={session.email || ""}
      currentUserId={session.userId || ""}
      initialSetting={setting}
      initialIndustries={industries}
      initialProducts={products}
      initialPosts={posts}
      initialLegalDocs={legalDocs}
      initialUsers={users}
    />
  );
}
