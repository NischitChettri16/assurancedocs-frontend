"use client";

import {
  useEffect,
  useState,
} from "react";

import api from "@/lib/api";

import DashboardLayout from "@/components/dashboard/dashboard-layout";

import HRProfileHeader from "@/components/profile/HRProfileHeader";
import HRProfileCard from "@/components/profile/HRProfileCard";
import HRStatsCard from "@/components/profile/HRStatsCard";
import SecurityCard from "@/components/profile/SecurityCard";
import EditHRProfileModal from "@/components/profile/EditHRProfileModal";

import { toast } from "react-toastify";
import { getErrorMessage } from "@/utils/error-parser";
import HRChangePasswordModal from "@/components/profile/HRChangePasswordModal";

export default function HRProfilePage() {

  const [profile, setProfile] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [passwordOpen, setPasswordOpen] =
    useState(false);

  const [editOpen, setEditOpen] =
    useState(false);


  const fetchProfile = async () => {

    try {

      const response =
        await api.get(
          "/api/auth/profile/"
        );

      console.log(
        "HR profile:",
        response.data
      );


      if (
        response.data.success
      ) {

        setProfile(
          response.data.profile
        );
      }

    } catch (error) {

      console.error(
        "HR profile error:",
        error
      );

      toast.error(
        getErrorMessage(error)
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchProfile();

  }, []);

  // ---------------------------------
  // Update HR profile
  // ---------------------------------

  const handleUpdateProfile = async (
    formData: any
  ): Promise<void> => {

    try {

      const payload =
        new FormData();

      payload.append(
        "first_name",
        formData.first_name
      );

      payload.append(
        "last_name",
        formData.last_name
      );

      payload.append(
        "phone",
        formData.phone
      );

      if (
        formData.profile_image
      ) {

        payload.append(
          "profile_image",
          formData.profile_image
        );
      }

      const response =
        await api.put(
          "/api/auth/profile/update/",
          payload,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

      const result =
        response.data;

      if (
        result.success
      ) {

        toast.success(
          result.message ||
            "Profile updated successfully."
        );

        setProfile(
          result.profile
        );

        setEditOpen(false);
        fetchProfile();


        return;
      }

      toast.error(
        result.message ||
          "Failed to update profile."
      );

    } catch (error) {

      console.error(
        "Update profile error:",
        error
      );

      toast.error(
        getErrorMessage(error)
      );

      throw error;
    }
  };


 const handleChangePassword = async (data: {
  current_password: string;
  new_password: string;
  confirm_password: string;
}) => {
  try {
    const response = await api.post(
      "/api/auth/change-password/",
      {
        ...data,
        "old_password":data.current_password
      }
    );

    const result = response.data;

    if (result.success) {
      toast.success(
        result.message ||
          "Password updated successfully."
      );

      setPasswordOpen(false);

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

        <HRProfileHeader
          profile={profile}
        />

        <div
          className="
            grid
            gap-6
            lg:grid-cols-3
          "
        >

          <div className="lg:col-span-2">

            <HRProfileCard
              profile={profile}
              onEdit={() =>
                setEditOpen(true)
              }
            />

          </div>

          <HRStatsCard
            totalVerifications={
              profile?.total_verifications ?? 0
            }

            genuine={
              profile?.genuine ?? 0
            }

            suspicious={
              profile?.suspicious ?? 0
            }

            fraudulent={
              profile?.fraudulent ?? 0
            }
          />

        </div>

        <SecurityCard
          onChangePassword={() =>
            setPasswordOpen(true)
          }
        />

        <EditHRProfileModal
          open={editOpen}
          onClose={() =>
            setEditOpen(false)
          }
          profile={profile}
          onSubmit={
            handleUpdateProfile
          }
        />

      </div>

  <HRChangePasswordModal
  open={passwordOpen}
  onClose={() =>
    setPasswordOpen(false)
  }
  onSubmit={handleChangePassword}
/>

    </DashboardLayout>
  );
}