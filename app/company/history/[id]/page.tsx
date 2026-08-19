"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";

import DashboardLayout from "@/components/dashboard/dashboard-layout";

import VerificationHeader from "@/components/company/history/details/verification_header";
import VerificationSummaryCard from "@/components/company/history/details/verification-summary-card";
import CertificateDetailsCard from "@/components/company/history/details/certificate-details-card";
import AuthenticityCard from "@/components/company/history/details/authenticity-card";
import VisualFeaturesCard from "@/components/company/history/details/visual-features-card";
import CertificatePreviewCard from "@/components/company/history/details/certificate-preview-card";
import AnalysisCard from "@/components/company/history/details/analysis-card";

export default function VerificationDetailPage() {

  const params = useParams();

  const id = params.id as string;

  const [verification, setVerification] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const response =
          await api.get(
            `/api/verification/verification/${id}/`
          );

        setVerification(
          response.data.verification
        );

      } finally {

        setLoading(false);

      }
    };

    fetchData();

  }, [id]);

  if (loading) {

    return (
      <DashboardLayout>
        Loading...
      </DashboardLayout>
    );
  }

  const handleDownload = async (
    previewUrl: string
  ) => {

    try {

      const response =
        await fetch(previewUrl);

      const blob =
        await response.blob();

      const url =
        window.URL.createObjectURL(blob);

      const link =
        document.createElement("a");

      link.href = url;

      link.download =
        "certificate.jpg";

      document.body.appendChild(
        link
      );

      link.click();

      link.remove();

      window.URL.revokeObjectURL(
        url
      );

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <DashboardLayout>

      <VerificationHeader
        verification={verification}
      />

      <div className="mt-8 space-y-6">

        <CertificatePreviewCard
          verification={verification}
          handleDownload={handleDownload}
        />

     

        <div
          className="
            grid
            gap-6
            lg:grid-cols-2
          "
        >

          <VerificationSummaryCard
            verification={verification}
          />

          <AuthenticityCard
            verification={verification}
          />

          <CertificateDetailsCard
            verification={verification}
          />

          <VisualFeaturesCard
            verification={verification}
          />

        </div>

           <AnalysisCard
          analysis={
            verification?.analysis
          }
        />

      </div>

    </DashboardLayout>
  );
}