"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { isApiConfigured } from "@/lib/api-client";

const createProductSchema = z.object({
  name: z.string().trim().min(2, "Product name is required"),
  slug: z.string().trim().min(2, "Slug is required"),
  category: z.string().trim().min(2, "Category is required"),
  description: z.string().trim().min(10, "Description must be at least 10 characters"),
  status: z.enum([
    "PLANNING",
    "IN_DEVELOPMENT",
    "TESTING",
    "READY_FOR_LAUNCH",
    "LIVE",
    "MAINTENANCE",
  ]),
  version: z.string().trim().min(1),
});

type CreateProductValues = z.infer<typeof createProductSchema>;

export default function CreateProductPage() {
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateProductValues>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      status: "PLANNING",
      version: "1.0.0",
    },
  });

  const onSubmit = async (values: CreateProductValues) => {
    setStatusMsg(null);
    setErrorMsg(null);

    if (!isApiConfigured()) {
      setErrorMsg(
        "Backend API URL (NEXT_PUBLIC_API_URL) is not configured. Connect DataRay Core API to persist new products."
      );
      return;
    }

    const token = window.localStorage.getItem("dataray_token");
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/products`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(values),
      }
    );

    if (!res.ok) {
      setErrorMsg("Failed to create product. Ensure you are signed in as Owner.");
      return;
    }

    setStatusMsg(`Product '${values.name}' created successfully.`);
    reset();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/owner/products"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-highlight"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Products
      </Link>

      <div>
        <h1 className="text-2xl font-semibold">Create Product</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Register a new software product in the DataRay Core Product Registry.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-xl border border-border bg-surface p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium">
              Product Name
            </label>
            <input
              {...register("name")}
              placeholder="e.g. SomBill ERP"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            />
            {errors.name ? (
              <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
            ) : null}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Slug</label>
            <input
              {...register("slug")}
              placeholder="e.g. sombill-erp"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            />
            {errors.slug ? (
              <p className="mt-1 text-xs text-destructive">{errors.slug.message}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Category</label>
            <input
              {...register("category")}
              placeholder="ERP / Security / HR"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Status</label>
            <select
              {...register("status")}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              <option value="PLANNING">Planning</option>
              <option value="IN_DEVELOPMENT">In Development</option>
              <option value="TESTING">Testing</option>
              <option value="READY_FOR_LAUNCH">Ready for Launch</option>
              <option value="LIVE">Live</option>
              <option value="MAINTENANCE">Maintenance</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Version</label>
            <input
              {...register("version")}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium">
            Description
          </label>
          <textarea
            {...register("description")}
            rows={4}
            placeholder="Describe the product capabilities and target domain..."
            className="w-full rounded-lg border border-border bg-background p-3 text-sm"
          />
          {errors.description ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.description.message}
            </p>
          ) : null}
        </div>

        {errorMsg ? (
          <p className="text-xs text-destructive">{errorMsg}</p>
        ) : null}
        {statusMsg ? (
          <p className="text-xs text-highlight">{statusMsg}</p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-10 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}
