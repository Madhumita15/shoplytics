"use client";

import React from "react";
import Image from "next/image";
import { useGetAllPendingVendors, useUpdateVendorStatus } from "@/hooks/useVendorHooks";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  XCircle,
  Store,
  Mail,
  MapPin,
  CalendarDays,
  LoaderCircle,
} from "lucide-react";

type Vendor = {
  id: number;
  name: string;
  email: string;
  profile_image?: string;
  shopName?: string;
  shopAddress?: string;
  vendorStatus: "pending" | "approved" | "rejected";
  isActive: boolean;
  isEmailVerifed: boolean;
  createdAt: string;
};

const VendorRequestManagement = () => {
  const {
    data: pendingVendorData,
    isLoading,
    isError,
    error,
  } = useGetAllPendingVendors();
  const {mutateAsync, isPending} = useUpdateVendorStatus()

  // Adjust according to your API response structure.
  const vendors: Vendor[] = Array.isArray(pendingVendorData)
    ? pendingVendorData
    : pendingVendorData?.vendors ??
      pendingVendorData?.data ??
      [];

  const handleVendorDecision = async(
    vendorId: number,
    status: "approved" | "rejected"
  ) => {
    await mutateAsync({userId: vendorId, status: status})
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="min-h-screen space-y-6 bg-[#1d0f18] p-4 text-white md:p-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Vendor Requests
          </h1>
          <p className="mt-1 text-sm text-white/50">
            Review vendor registrations and manage approval requests.
          </p>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-xl border border-[#E27E1A]/20 bg-[#E27E1A]/10 px-4 py-3">
          <div className="rounded-lg bg-[#E27E1A]/15 p-2">
            <Store className="size-5 text-[#E27E1A]" />
          </div>
          <div>
            <p className="text-xs text-white/50">Total Requests</p>
            <p className="text-xl font-bold text-[#E27E1A]">
              {vendors.length}
            </p>
          </div>
        </div>
      </div>

      {/* Vendor Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#281522] shadow-xl">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <h2 className="font-semibold text-white">
              Vendor Applications
            </h2>
            <p className="mt-1 text-xs text-white/40">
              Review the shop and account information before making a decision.
            </p>
          </div>

          <Badge className="border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/10">
            Pending Review
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <Table className="min-w-[1100px]">

            <TableHeader>
              <TableRow className="border-white/10 bg-[#1d0f18] hover:bg-[#1d0f18]">
                <TableHead className="px-5 py-4 text-white/50">
                  Vendor Information
                </TableHead>
                <TableHead className="text-white/50">
                  Shop Details
                </TableHead>
                <TableHead className="text-white/50">
                  Email Verification
                </TableHead>
                <TableHead className="text-white/50">
                  Registered
                </TableHead>
                <TableHead className="text-center text-white/50">
                  Approval Status
                </TableHead>
                <TableHead className="text-center text-white/50">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>

              {isLoading ? (
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableCell colSpan={6} className="h-40 text-center">
                    <div className="flex items-center justify-center gap-2 text-white/50">
                      <LoaderCircle className="size-5 animate-spin text-[#E27E1A]" />
                      Loading vendor requests...
                    </div>
                  </TableCell>
                </TableRow>
              ) : isError ? (
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center text-red-400"
                  >
                    {error?.message || "Failed to load vendor requests"}
                  </TableCell>
                </TableRow>
              ) : vendors.length === 0 ? (
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableCell colSpan={6} className="h-40 text-center">
                    <Store className="mx-auto mb-3 size-8 text-white/20" />
                    <p className="font-medium text-white/70">
                      No pending vendor requests
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      New vendor applications will appear here.
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                vendors.map((vendor) => (
                  <TableRow
                    key={vendor.id}
                    className="border-white/5 transition-colors hover:bg-white/[0.03]"
                  >

                    {/* Vendor Information */}
                    <TableCell className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {vendor.profile_image ? (
                          <Image
                            src={vendor.profile_image}
                            alt={vendor.name}
                            width={44}
                            height={44}
                            className="size-11 rounded-full border border-white/10 object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="flex size-11 items-center justify-center rounded-full bg-[#b51898]/20 font-bold text-[#e879d2]">
                            {vendor.name?.charAt(0)?.toUpperCase()}
                          </div>
                        )}

                        <div className="space-y-1">
                          <p className="font-semibold text-white">
                            {vendor.name}
                          </p>
                          <p className="text-xs text-white/40">
                            Vendor ID: #{vendor.id}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-white/50">
                            <Mail className="size-3" />
                            {vendor.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>

                    {/* Shop Details */}
                    <TableCell className="py-4">
                      <div className="space-y-2">
                        <p className="flex items-center gap-2 font-medium text-[#E27E1A]">
                          <Store className="size-4" />
                          {vendor.shopName || "N/A"}
                        </p>
                        <p className="flex items-center gap-2 text-xs text-white/50">
                          <MapPin className="size-3 shrink-0" />
                          {vendor.shopAddress || "Address not provided"}
                        </p>
                      </div>
                    </TableCell>

                    {/* Email Verification */}
                    <TableCell>
                      {vendor.isEmailVerifed ? (
                        <Badge className="border border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/10">
                          Verified
                        </Badge>
                      ) : (
                        <Badge className="border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/10">
                          Not Verified
                        </Badge>
                      )}
                    </TableCell>

                    {/* Registration Date */}
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm text-white/60">
                        <CalendarDays className="size-4 text-white/40" />
                        {formatDate(vendor.createdAt)}
                      </div>
                    </TableCell>

                    {/* Approval Status */}
                    <TableCell className="text-center">
                      <Badge className="border border-yellow-500/20 bg-yellow-500/10 capitalize text-yellow-400 hover:bg-yellow-500/10">
                        {vendor.vendorStatus}
                      </Badge>
                    </TableCell>

                    {/* Actions */}
                    <TableCell>
                      <div className="flex justify-center gap-2">
                        <Button
                          type="button"
                          size="sm"
                          disabled={vendor.vendorStatus !== "pending"}
                          onClick={() =>
                            handleVendorDecision(vendor.id, "approved")
                          }
                          className="gap-1.5 bg-green-600 cursor-pointer text-white hover:bg-green-700 disabled:opacity-40"
                        >
                          <CheckCircle2 className="size-4" />
                          Approve
                        </Button>

                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={vendor.vendorStatus !== "pending"}
                          onClick={() =>
                            handleVendorDecision(vendor.id, "rejected")
                          }
                          className="gap-1.5 border-red-500/30 cursor-pointer bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 disabled:opacity-40"
                        >
                          <XCircle className="size-4" />
                          Reject
                        </Button>
                      </div>
                    </TableCell>

                  </TableRow>
                ))
              )}

            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default VendorRequestManagement;