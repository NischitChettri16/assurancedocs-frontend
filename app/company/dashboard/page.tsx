"use client";

import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "@/components/company/dashboard/dashboard-layout";
import SectionHeader from "@/components/company/dashboard/section-header";
import StatCard from "@/components/company/dashboard/dashboard-stat-card";
import RecentVerificationsTable from "@/components/company/dashboard/recent-verifications-table";
import {
  UsersRound,
  ShieldCheck,
} from "lucide-react";

import api from "@/lib/api";

interface DashboardStats {
  total_hrs: number;
  verified_this_month: number;
}

interface Verification {
  id: string;
  student_name: string;
  course_name: string;
  decision: string;
  score: number;
  created_at: string;
}

interface DashboardResponse {
  success: boolean;
  stats: DashboardStats;
  recent_verifications: Verification[];
}

export default function DashboardPage() {

  const [
    dashboardData,
    setDashboardData,
  ] = useState<DashboardResponse | null>(
    null
  );

  const [
    loading,
    setLoading,
  ] = useState(true);

  const fetchDashboardData =
    async () => {

      try {

        const response =
          await api.get(
            "/api/company/dashboard/"
          );

        console.log(
          "Company dashboard:",
          response.data
        );

        if (
          response.data.success
        ) {

          setDashboardData(
            response.data
          );
        }

      } catch (error) {

        console.error(
          "Dashboard Error:",
          error
        );

      } finally {

        setLoading(false);

      }
    };

  useEffect(() => {

    fetchDashboardData();

  }, []);

  if (
    loading ||
    !dashboardData
  ) {

    return (
      <DashboardLayout>

        <div className="p-8">
          Loading dashboard...
        </div>

      </DashboardLayout>
    );
  }

  const {
    stats,
    recent_verifications,
  } = dashboardData;

  return (
    <DashboardLayout>

      <div
        className="
          space-y-8
        "
      >

        <SectionHeader
          title="Dashboard"
          description="
            Manage your company and HR team.
          "
        />

        {/* Stats */}
        <div
          className="
            grid
            gap-4
            md:grid-cols-2
          "
        >

          <StatCard
            title="Total HRs"
            value={
              stats.total_hrs
            }
          icon={
    <UsersRound
      size={24}
      className="text-blue-600"
    />
  }
          />

          <StatCard
            title="Verified"
            value={
              stats.verified_this_month
            }
            subtitle="This month"
             icon={
    <ShieldCheck
      size={24}
      className="text-emerald-600"
    />
  }

          />

        </div>

        {/* Recent Verifications */}
        <RecentVerificationsTable
          data={
            recent_verifications
          }
        />

      </div>

    </DashboardLayout>
  );
}