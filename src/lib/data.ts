import { cache } from "react";
import { prisma } from "./prisma";
import {
  IndustryDTO,
  LegalDocumentDTO,
  PostDTO,
  ProductDTO,
  ProductType,
  SettingDTO,
} from "./types";
import { normalizeSpecs } from "./utils";

async function withDbRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    const code = (err as { code?: string })?.code;
    const msg = (err as Error)?.message || "";
    if (
      code === "P1001" ||
      code === "P1002" ||
      code === "P1017" ||
      code === "P2024" ||
      msg.includes("Can't reach database server") ||
      msg.includes("Server has closed the connection") ||
      msg.includes("Connection reset") ||
      msg.includes("Timed out")
    ) {
      await new Promise((r) => setTimeout(r, 300));
      return await fn();
    }
    throw err;
  }
}

export const getSetting = cache(async (): Promise<{
  data: SettingDTO;
  source: "database";
}> => {
  const row = await withDbRetry(() =>
    prisma.setting.findUnique({ where: { id: 1 } })
  );
  if (!row) {
    throw new Error(
      "Pengaturan perusahaan (Setting id=1) belum tersedia di database Supabase. Jalankan prisma seed terlebih dahulu."
    );
  }
  return { data: row, source: "database" };
});

export const getIndustries = cache(async (): Promise<IndustryDTO[]> => {
  const rows = await withDbRetry(() =>
    prisma.industry.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { products: true } } },
    })
  );
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    imageUrl: row.imageUrl,
    createdAt: row.createdAt.toISOString(),
    _count: row._count,
  }));
});

export async function getIndustryBySlug(slug: string): Promise<{
  industry: IndustryDTO;
  products: ProductDTO[];
} | null> {
  const row = await prisma.industry.findUnique({
    where: { slug },
    include: {
      products: {
        orderBy: { createdAt: "desc" },
        include: {
          industries: { select: { id: true, name: true, slug: true } },
        },
      },
    },
  });
  if (!row) return null;
  return {
    industry: {
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description,
      imageUrl: row.imageUrl,
      createdAt: row.createdAt.toISOString(),
      _count: { products: row.products.length },
    },
    products: row.products.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      type: p.type,
      summary: p.summary,
      description: p.description,
      imageUrl: p.imageUrl,
      brochureUrl: p.brochureUrl,
      specs: normalizeSpecs(p.specs),
      isFeatured: p.isFeatured,
      industries: p.industries,
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
    })),
  };
}

export async function getProducts(filters?: {
  type?: ProductType | "ALL";
  industrySlug?: string;
  featuredOnly?: boolean;
  query?: string;
}): Promise<ProductDTO[]> {
  const rows = await withDbRetry(() =>
    prisma.product.findMany({
      where: {
        ...(filters?.type && filters.type !== "ALL"
          ? { type: filters.type }
          : {}),
        ...(filters?.featuredOnly ? { isFeatured: true } : {}),
        ...(filters?.industrySlug
          ? { industries: { some: { slug: filters.industrySlug } } }
          : {}),
        ...(filters?.query
          ? {
              OR: [
                { name: { contains: filters.query, mode: "insensitive" } },
                { summary: { contains: filters.query, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      include: {
        industries: { select: { id: true, name: true, slug: true } },
        relatedTo: {
          select: {
            id: true,
            name: true,
            slug: true,
            type: true,
            summary: true,
            imageUrl: true,
          },
        },
      },
    })
  );

  return rows.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    type: p.type,
    summary: p.summary,
    description: p.description,
    imageUrl: p.imageUrl,
    brochureUrl: p.brochureUrl,
    specs: normalizeSpecs(p.specs),
    isFeatured: p.isFeatured,
    industries: p.industries,
    relatedTo: p.relatedTo,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));
}

export async function getProductBySlug(
  slug: string
): Promise<ProductDTO | null> {
  const p = await prisma.product.findUnique({
    where: { slug },
    include: {
      industries: { select: { id: true, name: true, slug: true } },
      relatedTo: {
        select: {
          id: true,
          name: true,
          slug: true,
          type: true,
          summary: true,
          imageUrl: true,
        },
      },
    },
  });
  if (!p) return null;
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    type: p.type,
    summary: p.summary,
    description: p.description,
    imageUrl: p.imageUrl,
    brochureUrl: p.brochureUrl,
    specs: normalizeSpecs(p.specs),
    isFeatured: p.isFeatured,
    industries: p.industries,
    relatedTo: p.relatedTo,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export async function getPosts(category?: string): Promise<PostDTO[]> {
  const rows = await withDbRetry(() =>
    prisma.post.findMany({
      where: category && category !== "ALL" ? { category } : undefined,
      orderBy: { createdAt: "desc" },
    })
  );
  return rows.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    category: p.category,
    content: p.content,
    imageUrl: p.imageUrl,
    eventDate: p.eventDate ? p.eventDate.toISOString() : null,
    createdAt: p.createdAt.toISOString(),
  }));
}

export async function getPostBySlug(slug: string): Promise<PostDTO | null> {
  const p = await prisma.post.findUnique({ where: { slug } });
  if (!p) return null;
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    category: p.category,
    content: p.content,
    imageUrl: p.imageUrl,
    eventDate: p.eventDate ? p.eventDate.toISOString() : null,
    createdAt: p.createdAt.toISOString(),
  };
}

export async function getLegalDocuments(
  activeOnly = false
): Promise<LegalDocumentDTO[]> {
  const rows = await withDbRetry(() =>
    prisma.legalDocument.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    })
  );
  return rows.map((d) => ({
    ...d,
    createdAt: d.createdAt.toISOString(),
    updatedAt: d.updatedAt.toISOString(),
  }));
}
