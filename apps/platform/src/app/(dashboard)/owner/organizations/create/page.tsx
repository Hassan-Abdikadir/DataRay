"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { isApiConfigured } from "@/lib/api-client";

const createOrgSchema = z.object({
  name: z.string().trim().min(2, "Organization name is required"),
  slug: z.string().trim().min(2, "Slug is required"),
  status: z.enum(["PENDING", "ACTIVE", "SUSPENDED"]),
});

type CreateOrgValues = z.infer<typeof createOrgSchema>;

export default function CreateOrganizationPage() {
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateOrgValues>({
    resolver: zodResolver(createOrgSchema),
    defaultValues: { status: "ACTIVE" },
  });

  const onSubmit = async (values: CreateOrgValues) => {
    setStatusMsg(null);
    setErrorMsg(null);

    if (!isApiConfigured()) {
      setErrorMsg(
        "Backend API URL (NEXT_PUBLIC_API_URL) is not configured. Connect DataRay Core API to create organizations."
      );
      return;
    }

    const token = window.localStorage.getItem("dataray_token");
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/organizations`,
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
      setErrorMsg("Failed to create organization. Owner authorization required.");
      return;
    }

    setStatusMsg(`Organization '${values.name}' created successfully.`);
    reset();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/owner/organizations"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-highlight"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Organizations
      </Link>

      <div>
        <h1 className="text-2xl font-semibold">Add Organization</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Provision a new tenant organization in DataRay Core.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-xl border border-border bg-surface p-6"
      >
        <div>
          <label className="mb-1.5 block text-xs font-medium">
            Organization Name
          </label>
          <input
            {...register("name")}
            placeholder="e.g. Horn Logistics Ltd"
            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Slug</label>
            <input
              {...register("slug")}
              placeholder="e.g. horn-logistics"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            />
            {errors.slug ? (
              <p className="mt-1 text-xs text-destructive">{errors.slug.message}</p>
            ) : null}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium">Status</label>
            <select
              {...register("status")}
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
            >
              <option value="ACTIVE">Active</option>
              <option value="PENDING">Pending</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>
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
          {isSubmitting ? "Creating..." : "Add Organization"}
        </button>
      </form>
    </div>
  );
}
