"use client";

import React, {
  useEffect,
  useState,
} from "react";

import api from "@/lib/api";

import DashboardLayout from "@/components/company/dashboard/dashboard-layout";

import ProfileHeader from "@/components/company/profile/ProfileHeader";
import CompanyProfileCard from "@/components/company/profile/CompanyProfileCard";
import CompanyStatsCard from "@/components/company/profile/CompanyStatsCard";
import SecurityCard from "@/components/company/profile/securityCard";
import EditCompanyModal from "@/components/company/profile/EditCompanyModal";
import ChangePasswordModal from "@/components/company/profile/ChangePassword";

import { toast } from "react-toastify";
import { getErrorMessage } from "@/utils/error-parser";

const CompanyProfile = () => {

  const [
    company,
    setCompany,
  ] = useState<any>(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    isEditOpen,
    setIsEditOpen,
  ] = useState(false);

  const [
    openPassword,
    setOpenPassword,
  ] = useState(false);

  // --------------------------------
  // Fetch profile
  // --------------------------------

  const fetchProfile = async () => {

    try {

      const response =
        await api.get(
          "/api/company/profile/"
        );

      console.log(
        "Company profile response:",
        response.data
      );

      if (
        response.data.success
      ) {

        setCompany(
          response.data.company
        );
      }

    } catch (error) {

      console.error(
        "Profile error:",
        error
      );

      toast.error(
        getErrorMessage(error)
      );

    } finally {

      setLoading(false);

    }
  };

  // --------------------------------
  // Update company profile
  // --------------------------------

  const handleUpdateCompany = async (
    formData: any
  ) => {

    try {

      const payload =
        new FormData();

      payload.append(
        "name",
        formData.name
      );

      payload.append(
        "phone",
        formData.phone || ""
      );

      payload.append(
        "website",
        formData.website || ""
      );

      if (
        formData.logo
      ) {

        payload.append(
          "logo",
          formData.logo
        );
      }

      const response =
        await api.put(
          "/api/company/profile/update/",
          payload
        );

      const data =
        response.data;

      if (
        data.success
      ) {

        toast.success(
          data.message
        );

        setCompany(
          data.company
        );

        setIsEditOpen(false);

        return;
      }

      toast.error(
        data.message ||
          "Failed to update company profile."
      );

    } catch (error) {

      console.error(
        "Update company error:",
        error
      );

      toast.error(
        getErrorMessage(error)
      );
    }
  };

  // --------------------------------
  // Change password
  // --------------------------------

  const handleChangePassword = async (
    data: {
      old_password: string;
      new_password: string;
      confirm_password: string;
    }
  ) => {

    try {

      const response =
        await api.post(
          "/api/company/change-password/",
          data
        );

      const result =
        response.data;

      if (
        result.success
      ) {

        toast.success(
          result.message ||
            "Password updated successfully."
        );

        setOpenPassword(false);

        return;
      }

      toast.error(
        result.message ||
          "Failed to update password."
      );

    } catch (error) {

      console.error(
        "Change password error:",
        error
      );

      toast.error(
        getErrorMessage(error)
      );
    }
  };

  useEffect(() => {

    fetchProfile();

  }, []);

  if (loading) {

    return (
      <DashboardLayout>
        Loading...
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="space-y-6">

        <ProfileHeader
          openModal={() =>
            setIsEditOpen(true)
          }
        />

        <div
          className="
            grid
            gap-6
            lg:grid-cols-3
          "
        >

          <div className="lg:col-span-2">

            <CompanyProfileCard
              company={company}
              openModal={() =>
                setIsEditOpen(true)
              }
            />

          </div>

        </div>

        <CompanyStatsCard
          total_hrs={
            company?.total_hrs ?? 0
          }
          total_verifications={
            company?.total_verifications ?? 0
          }
        />

        <SecurityCard
          openChangePasswordModal={() =>
            setOpenPassword(true)
          }
        />

      </div>

      {/* Edit Company */}
      <EditCompanyModal
        open={isEditOpen}
        onClose={() =>
          setIsEditOpen(false)
        }
        company={company}
        onSubmit={
          handleUpdateCompany
        }
      />

      {/* Change Password */}
      <ChangePasswordModal
        open={openPassword}
        onClose={() =>
          setOpenPassword(false)
        }
        onSubmit={
          handleChangePassword
        }
      />

    </DashboardLayout>
  );
};

export default CompanyProfile;