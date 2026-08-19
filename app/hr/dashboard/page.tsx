"use client";

import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "@/components/dashboard/dashboard-layout";
import HistoryTable from "@/components/dashboard/history-table";
import StatsSection from "@/components/dashboard/stats-section";

import api from "@/lib/api";

import { toast } from "react-toastify";
import { getErrorMessage } from "@/utils/error-parser";

interface DashboardStats {
  total_verifications: {
    count: number;
    change: number;
    change_type: string;
  };

  genuine: {
    count: number;
    change: number;
    change_type: string;
  };

  suspicious: {
    count: number;
    change: number;
    change_type: string;
  };

  fraudulent: {
    count: number;
    change: number;
    change_type: string;
  };
}

interface Verification {
  id: string;
  student_name: string;
  course_name: string;
  platform: string;
  authenticity_score: number;
  decision: string;
  created_at: string;
}

export default function DashboardPage() {

  const [
    stats,
    setStats,
  ] = useState<DashboardStats | null>(
    null
  );

  const [
    verifications,
    setVerifications,
  ] = useState<Verification[]>(
    []
  );

  const [
    loading,
    setLoading,
  ] = useState(true);

  const fetchDashboard =
    async () => {

      try {

        setLoading(true);

        const [
          statsResponse,
          verificationResponse,
        ] = await Promise.all([
          api.get(
            "/api/auth/hr-dashboard-stats/"
          ),

          api.get(
            "/api/auth/recent-verifications/",
            {
              params: {
                page: 1,
                page_size: 5,
              },
            }
          ),
        ]);

        console.log(
          "Stats:",
          statsResponse.data
        );

        console.log(
          "Verifications:",
          verificationResponse.data
        );

        if (
          statsResponse.data.success
        ) {

          setStats(
            statsResponse.data.stats
          );

        }

        if (
          verificationResponse.data.success
        ) {

          setVerifications(
            verificationResponse.data.results || []
          );

        }

      } catch (error) {

        console.error(
          "Dashboard error:",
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

    fetchDashboard();

  }, []);

  return (
    <DashboardLayout>

      <div className="space-y-8">

        <div>

          <h2
            className="
              text-3xl
              font-bold
            "
          >
            Dashboard Overview
          </h2>

          <p
            className="
              mt-1
              text-slate-500
            "
          >
            Overview of your certificate verifications.
          </p>

        </div>

        <StatsSection
          stats={stats}
          isLoading={loading}
        />

        <HistoryTable
          verifications={
            verifications
          }
          isLoading={loading}
        />

      </div>

    </DashboardLayout>
  );
}