"use client"

import DashboardLayout from '@/components/company/dashboard/dashboard-layout';
import UploadCertificateCard from "@/components/dashboard/upload-certificate-card";
import VerificationResultCard from "@/components/dashboard/verification-result-card";

import api from "@/lib/api";
import { useVerificationStore } from "@/store/verification.store";
import { useEffect, useState } from "react";



const VerifyCertificate = () => {
      const [selectedFile, setSelectedFile] =
        useState<File | null>(null);
    
      const [dragActive, setDragActive] =
        useState(false);
    
      const {
      setVerificationId,
      verificationId,
      result,
      progress,
      isUploading,
      setResult,
      setUploading,
      setStatus,
      setProgress,
      setError,
    } = useVerificationStore();
    
      const handleFileSelect = (
        file: File
      ) => {
        setSelectedFile(file);
      };
    
      const handleVerify = async () => {
    
        if (!selectedFile) return;
    
        try {
          setResult(null);
    
          setUploading(true);
    
          const formData =
            new FormData();
    
          formData.append(
            "certificate",
            selectedFile
          );
    
          const response =
            await api.post(
              "/api/verification/verify-certificate/",
              formData,
              {
                headers: {
                  "Content-Type":
                    "multipart/form-data",
                },
              }
            );
    
          setVerificationId(
            response.data.verification_id
          );
          console.log("response from main url: ",response.data);
    
        } catch (error) {
    
          console.error(
            "Verification failed:",
            error
          );
    
          setUploading(false);
        }
      };
    
     
    
    useEffect(() => {
      if (!verificationId)
        return;
    
      const interval =
        setInterval(
          async () => {
            try {
    
              const response =
                await api.get(
                  `/api/verification/status/${verificationId}/`
                );
    
    
              const res =
                response.data;
                console.log("response: ",res);
    
              setStatus(
                res.status
              );
    
              setProgress(
                res.progress || 0
              );
    
              if (
                res.status ===
                "COMPLETED"
              ) {
    
                setResult(
                  res.data
                );
    
                setUploading(
                  false
                );
    
                clearInterval(
                  interval
                );
              }
    
              if (
                res.status ===
                "FAILED"
              ) {
                setResult(
                  res.data
                )
    
                setError(
                  res.data?.error ||
                    "Verification failed"
                );
    
                setUploading(
                  false
                );
    
                clearInterval(
                  interval
                );
              }
    
            } catch (error) {
    
              console.error(
                error
              );
    
              setUploading(
                false
              );
    
              clearInterval(
                interval
              );
            }
          },
          3000
        );
    
      return () =>
        clearInterval(
          interval
        );
    }, [verificationId]);
    
    
    
    
  return (
   
    <DashboardLayout>


            <UploadCertificateCard
        selectedFile={
          selectedFile
        }
        dragActive={
          dragActive
        }
        isUploading={
          isUploading
        }
        onFileSelect={
          handleFileSelect
        }
        onDragActive={
          setDragActive
        }
        onVerify={
          handleVerify
        }
      />

      
<VerificationResultCard
  result={result}
  isProcessing={isUploading}
  progress={progress}
  status={status}
  
/>


          </DashboardLayout>
  )
}

export default VerifyCertificate;
