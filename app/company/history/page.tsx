"use client"

import DashboardLayout from "@/components/company/dashboard/dashboard-layout";
import HistoryHeader from "@/components/history/history-header";
import HistoryStats from "@/components/history/history-stats";
import HistoryFilters from "@/components/history/history-filters";
import VerificationTable from "@/components/history/verification-table";
import HistoryPagination from "@/components/history/history-pagination";
import { useState,useEffect } from "react";
import api from "@/lib/api";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function HistoryPage() {
  const router=useRouter();
  const[verification,setVerifications]=useState([]);
  const[search,setSearch]=useState("");
  const[provider,setProvider]=useState("");
  const[decision,setDecision]=useState("");
  const[page,setPage]=useState(1);
  const[isLoading,setIsLoading]=useState(false);
  const[pagination,setPagination]=useState({
    page:1,
    total_pages:1,
    total_records:0,
    has_next:false,
    has_previous:false,
  });

  const [stats, setStats] =
  useState({
    total_checks: 0,
    genuine: 0,
    suspicious: 0,
    fraudulent: 0,
  });

  const fetchStats = async () => {
 console.log("fetchStats called");
  try {

    const response =
      await api.get(
        "/api/verification/verification/stats/"
      );
     console.log("stats response: ",response.data);
    if (
      response.data.success
    ) {

      setStats(
        response.data.stats
      );
    }

  } catch (error) {

    console.error(
      "Stats error:",
      error
    );
  }
};


console.log("paginations: ",pagination)

const fetchVerifications =
    async () => {
       console.log("fetch verification hitted");
      try {

        const response =
          await api.get(
            "/api/verification/verifications/",
            {
              params: {
                search,
                provider,
                decision,
                page,
              },
            }
          );

        const data=response.data;
        console.log("verification data: ",response);

        setVerifications(
          data.results
        );

        setPagination(
          data.pagination
        );

      } catch (error) {
        console.error(error);
      }
    };
   



  useEffect(() => {
      fetchStats();
    fetchVerifications();
  
  }, [search,page,decision,provider]);

const onView=(id:string)=>{
  router.push(`/company/history/${id}`)
}


const handleDelete = async (id: string) => {
  try {
  const confirm= window.confirm("Do you want to delete this verification?");
  if(confirm){
    
    await api.delete(
      `/api/verification/verification/${id}/delete/`
    );

    toast.success(
      "Verification deleted successfully"
    );

    fetchVerifications();
  }

  } catch (error) {

    toast.error(
      "Failed to delete verification"
    );

  }
};




return ( <DashboardLayout>

  <HistoryHeader />

  <HistoryStats stats={stats} />

  <HistoryFilters 
  search={search}
  setSearch={setSearch}
  provider={provider}
  setProvider={setProvider}
  decision={decision}
  setDecision={setDecision}
  />
 
  <VerificationTable verifications={verification} onView={onView} onDelete={handleDelete}  />

  <HistoryPagination page={pagination.page} totalPages={pagination.total_pages} hasNext={pagination.has_next} onPageChange={setPage} hasPrevious={pagination.has_previous} />

</DashboardLayout>


);
}
