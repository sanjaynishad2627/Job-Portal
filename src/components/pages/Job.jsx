import React from "react";
import { Button } from "../ui/button";
import { Bookmark } from "lucide-react";
import { AvatarImage, Avatar } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { JOB_API_END_POINT, USER_API_END_POINT } from "../utils/constantapi";
import axios from "axios";
import { toast } from "sonner";
import {setSavedJobs} from '../../redux/authSlice'

const Job = ({ job }) => {
  const navigate = useNavigate();
  //  const jobId ="KJHGHJKBVCVBN"

  const dispatch = useDispatch()

  const { user } = useSelector((store) => store.auth);

  const isSaved = user?.savedJobs?.includes(job?._id) || false;

   const saveJobHandler = async()=>{

    try {

        let res;

        if(isSaved){

            res = await axios.delete(
                `${USER_API_END_POINT}/unsave-job/${job._id}`,
                {
                    withCredentials:true
                }
            )

            const updatedSavedJobs =
                user.savedJobs.filter(
                    (id)=>id !== job._id
                );

            dispatch(setSavedJobs(updatedSavedJobs));

        }else{

            res = await axios.post(
                `${USER_API_END_POINT}/save-job/${job._id}`,
                {},
                {
                    withCredentials:true
                }
            )

            const updatedSavedJobs = [
                ...user.savedJobs,
                job._id
            ];

            dispatch(setSavedJobs(updatedSavedJobs));
        }

        toast.success(res.data.message);

    } catch (error) {

        toast.error(error.response.data.message);
    }
}

  const daysAgoFunction = (mongodbTime) => {
    const createtAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createtAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };
  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-gray-100">
      <div className="flex items-center justify-between ">
        <p className="text-sm text-gray-500">
          {daysAgoFunction(job?.createdAt) === 0
            ? "Today"
            : `${daysAgoFunction(job?.createdAt)} days ago`}
        </p>
        <Button
          onClick={saveJobHandler}
          variant="outline"
          className="rounded-full"
          size="icon"
        >
          <Bookmark />
        </Button>
      </div>

      <div className="flex item-center gap-2 my-2">
        <Button className="p-6" variant="outline" size="icon">
          <Avatar>
            <AvatarImage src={job?.company?.logo} />
          </Avatar>
        </Button>
        <div>
          <h1 className="font-medium text-lg">{job?.company?.name}</h1>
          <p className="text-sm text-gray-500">India</p>
        </div>
      </div>
      <div>
        <h1 className="font-bold text-lg my-2">{job?.title}</h1>
        <p className="text-sm text-gray-600">{job?.description}</p>
      </div>
      <div className="flex item-center gap-1 mt-4 ">
        <Badge className="text-blue-700 font-bold" variant="ghost">
        {job?.position} position
        </Badge>
        <Badge className="text-[#F83002] font-bold" variant="ghost">
          {job?.jobType}
        </Badge>
        <Badge className="text-[#7209b7] font-bold" variant="ghost">
          {job?.salary}LPA
        </Badge>
      </div>
      <div className="flex items-center gap-4 mt-4">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          variant="outline"
        >
          Details
        </Button>
      </div>
    </div>
  );
};

export default Job;
