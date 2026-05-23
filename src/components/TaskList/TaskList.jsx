import React from "react";

const TaskList = () => {
  return (
    <div
      id="tasklist"
      className="h-[50%] overflow-x-auto w-full py-5 text-white flex item-center justify-start flex-nowrap gap-8  mt-10"
    >
      <div className="flex-shrink-0 h-full w-[300px] bg-red-400 ml-12 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 px-3 text-sm py-1 mt-3 ml-3 rounded ">
            High
          </h3>
          <h4 className="text-sm mr-2">20 feb 2024</h4>
        </div>
        <h2 className="mt-5 ml-2 text-2xl font-semibold">
          Make a youtube video
        </h2>
        <p className="text-sm mt-2 ml-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
          unde, impedit quos fuga nulla quas.
        </p>
      </div>
      <div className="flex-shrink-0 h-full w-[300px] bg-blue-400 ml-12 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 px-3 text-sm py-1 mt-3 ml-3 rounded ">
            High
          </h3>
          <h4 className="text-sm">20 feb 2024</h4>
        </div>
        <h2 className="mt-5 ml-2 text-2xl font-semibold">
          Make a youtube video
        </h2>
        <p className="text-sm mt-2 ml-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
          unde, impedit quos fuga nulla quas.
        </p>
      </div>
      <div className="flex-shrink-0 h-full w-[300px] bg-green-400 ml-12 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 px-3 text-sm py-1 mt-3 ml-3 rounded ">
            High
          </h3>
          <h4 className="text-sm">20 feb 2024</h4>
        </div>
        <h2 className="mt-5 ml-2 text-2xl font-semibold">
          Make a youtube video
        </h2>
        <p className="text-sm mt-2 ml-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
          unde, impedit quos fuga nulla quas.
        </p>
      </div>
      <div className="flex-shrink-0 h-full w-[300px] bg-yellow-400 ml-12 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 px-3 text-sm py-1 mt-3 ml-3 rounded ">
            High
          </h3>
          <h4 className="text-sm">20 feb 2024</h4>
        </div>
        <h2 className="mt-5 ml-2 text-2xl font-semibold">
          Make a youtube video
        </h2>
        <p className="text-sm mt-2 ml-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
          unde, impedit quos fuga nulla quas.
        </p>
      </div>
    </div>
  );
};

export default TaskList;
