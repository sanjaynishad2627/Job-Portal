import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {setsearchJobByText} from '../../redux/jobSlice'
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJob from "@/hooks/admin job/useGetAllAdminJob";

const AdminJobs = () => {
  const navigate = useNavigate();
  useGetAllAdminJob();

  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(setsearchJobByText(input));
  }, [input]);
  return (
    <div>
      <Navbar />
      <div className=" max-w-6xl mx-auto my-10">
        <div className="flex item-center justify-between my-5">
          <Input
            onChange={(e) => setInput(e.target.value)}
            className="w-fit"
            placeholder="Filter by name, role"
          />
          <Button onClick={() => navigate("/admin/jobs/create")}>
            {" "}
            New Jobs
          </Button>
        </div>
        <AdminJobsTable />
      </div>
    </div>
  );
};

export default AdminJobs;
