"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "@/components/company/dashboard/dashboard-layout";

import SectionHeader from "@/components/company/dashboard/section-header";

import AddHRModal from "@/components/company/hr/add-hr-modal";

import HRTable from "@/components/company/hr/hr-table";

import VerifyHROTPModal from "@/components/company/hr/verify-hr-otp-modal";
import api from "@/lib/api";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/utils/error-parser";

export default function HRPage() {
  const [addHROpen, setAddHROpen] =
    useState(false);

  const [otpOpen, setOtpOpen] =
    useState(false);
  const[isLoading,setIsLoading]=useState(false);

  const [hrData, setHRData] =
    useState({
      first_name: "",
      last_name: "",
      email: "",
    });


const onCloseAfterOTPSend=async()=>{
 
  setAddHROpen(false);
   setOtpOpen(true);
}





  const handleVerifyOTP =
    async (otp: string) => {
      try {
        const payload = {
          ...hrData,
          otp,
        };

        console.log(
          "Create HR:",
          payload
        );

        const response=await api.post('/api/auth/create-hr/',payload)
        const result=response.data;
        console.log("create-hr response: ",result);
        if(result.success){
          toast.success(result.message);
          setOtpOpen(false);
          setHRData({
          first_name: "",
          last_name: "",
          email: "",
        });
        fetchHRs();
          return;
        }
      

      } catch (error) {
        console.error(error);
        toast.error(getErrorMessage(error))
      }
    };

  const handleResendOTP =
    async () => {
      try {
        console.log(
          "Resend OTP:",
          hrData.email
        );

        /**
         * await resendHROTP({
         *   email: hrData.email
         * })
         */
      } catch (error) {
        console.error(error);
      }
    };




interface HR {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  is_active: boolean;
  created_at: string;
}

const[search,setSearch]=useState("")
const[hrs,setHrs]=useState<HR[]>([]);

const[page,setPage]=useState(1);
const [pagination,setPagination]=useState({
  page:1,
  page_size:10,
  total_pages:1,
  total_records:0,
  has_next:false,
  has_previous:false,
});

const handleDelete=async(id:string)=>{

}






const fetchHRs=async(pageNumber=page,searchTerm=search)=>{
   try{
    const response=await api.get('/api/company/hrs/',{
      params:{
        page:pageNumber,
        search:searchTerm
      }
    });
    console.log("hr data:",response.data);
    setHrs(response.data.results);
    setPagination(response.data.pagination);

   }catch(error){
   console.log(error);
   }
}


useEffect(()=>{
  fetchHRs(
    page,search
  )
},[page]);








  return (
    <DashboardLayout>
      <div
        className="
          space-y-6
        "
      >
        <SectionHeader
          title="HR Management"
          description="Manage your HR team."
          action={
            <button
              onClick={() =>
                setAddHROpen(true)
              }
              className="
                rounded-xl
                bg-blue-600
                px-4 py-2
                text-white
              "
            >
              Add HR
            </button>
          }
        />

        <HRTable
         hrs={hrs}
         search={search}
         page={page}
         pagination={pagination}
         onSearchChange={(value)=>{
          setSearch(value);
          setPage(1);
          fetchHRs(1,value)
         }}
         onPageChange={
          setPage
         }
         onHRDelete={handleDelete}
        />

        <AddHRModal
         open={addHROpen}
         onClose={()=>{
            setAddHROpen(false);
         }}
         closeAfterOTPSent={onCloseAfterOTPSend}
         isLoading={isLoading}
         setLoading={setIsLoading}
         setHrData={setHRData}
        />

         <VerifyHROTPModal
          open={otpOpen}
          email={hrData.email}
          onClose={() =>
            setOtpOpen(false)
          }
          onVerify={
            handleVerifyOTP
          }
          onResend={
            handleResendOTP
          }
        /> 
      </div>
    </DashboardLayout>
  );
}