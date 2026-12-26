import { useContext, useEffect, useState } from "react";
import { JobContext } from "../context/JobCardContext";
import Edit from "./Edit";
import Delete from "./Delete";
import PostedDate from "./PostedDate";

const AllJob = (props) => {
  const [JobCardData, setJobCardData] = useContext(JobContext);
  const [comp,setComp] = useState(false);
  const [dlt,setDlt] = useState(false);
  const changing = (newStatus) => {
    setJobCardData((prev) =>
      prev.map((elem) =>
        elem.id === props.idx ? { ...elem, status: newStatus } : elem
      )
    );
  };

  useEffect(() => {
    localStorage.setItem("jobCardData", JSON.stringify(JobCardData));
  }, [JobCardData]);

  return (
    <div
      className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] 
                items-center gap-4 px-10 py-3 
                 text-gray-500 text-sm 
                font-semibold uppercase "
    >
      <h1>{props.jobTitle}</h1>
      <h1>{props.Type}</h1>
      <h1>{props.applicants}</h1>
      <h1><PostedDate posted = {props.posted}/></h1>

        {comp&& <Edit id = {props.idx} key={props.idx} comp = {comp} setComp = {setComp}/>}
        {dlt&& <Delete id = {props.idx} key={props.idx} dlt = {dlt} setDlt = {setDlt}/>}

      <div className="flex items-center gap-2">
        <h1
          className={`${
            props.status === "Active"
              ? "text-green-500"
              : props.status === "Paused"
                ? "text-orange-400"
                : props.status === "Closed"
                  ? "text-red-600"
                  : "text-purple-600"
          }`}
        >
          {props.status}
        </h1>

        {/* Menu button */}
        <div className="relative group">
          <button className="px-2 py-1 rounded hover:bg-gray-300">⋮</button>

          {/* Dropdown menu */}
          <div className="hidden group-hover:block absolute right-0 top-full z-50 bg-white shadow-lg rounded-lg w-36">
            <button onClick={() => setComp(true)} className=" block w-full text-left px-4 py-2 hover:bg-gray-100">
              Edit           
            </button>
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => setDlt(true)}>
              Delete
            </button>
            <div className="block">
              {props.status === "Active" && (
                <>
                  <button
                    onClick={() => {
                      changing("Paused");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Paused
                  </button>
                  <button
                    onClick={() => {
                      changing("Closed");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Closed
                  </button>
                  <button
                    onClick={() => {
                      changing("Filled");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Filled
                  </button>
                </>
              )}

              {props.status === "Paused" && (
                <>
                  <button
                    onClick={() => {
                      changing("Active");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Active
                  </button>
                  <button
                    onClick={() => {
                      changing("Closed");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Closed
                  </button>
                  <button
                    onClick={() => {
                      changing("Filled");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Filled
                  </button>
                </>
              )}

              {props.status === "Closed" && (
                <>
                  <button
                    onClick={() => {
                      changing("Active");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Active
                  </button>
                  <button
                    onClick={() => {
                      changing("Paused");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Paused
                  </button>
                  <button
                    onClick={() => {
                      changing("Filled");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Filled
                  </button>
                </>
              )}
              {props.status === "Filled" && (
                <>
                  <button
                    onClick={() => {
                      changing("Active");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Active
                  </button>
                  <button
                    onClick={() => {
                      changing("Paused");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Paused
                  </button>
                  <button
                    onClick={() => {
                      changing("Closed");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Closed
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllJob;
