import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { NavLink } from "react-router";

function Paste() {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchbar, setSearchBar] = useState("");

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchbar.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
  }

  return (
    <div className="mt-2 px-6 py-4">
      <div className="mt-4">
        <input
          type="search"
          value={searchbar}
          onChange={(e) => setSearchBar(e.target.value)}
          placeholder="Search title"
          className="block w-3/4 p-4 ps-5 text-lg text-gray-900 border-2 border-gray-800 rounded-lg bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-0"
        />
      </div>
      <h1 className="text-left py-2 font-extrabold text-4xl mt-8">
        All Pastes
      </h1>
      {filteredData.length > 0 &&
        filteredData.map((paste) => {
          return (
            <div
              key={paste._id}
              className="flex flex-col gap-5 mt-8 bg-white shadow-2xl rounded-xl hover:scale-105 duration-200 p-4"
            >
              <div>
                <div className="text-left pb-2 font-bold text-2xl">
                  {paste.title}
                </div>
                <div className="float-right">
                  {paste.createdAt.toLocaleString()}
                </div>
                <div className="text-left py-3">{paste.content}</div>
                <div className="flex flex-row gap-4 place-content-evenly flex-wrap">
                  <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2">
                    <NavLink to={"/?pasteId=" + paste._id}>Edit</NavLink>
                  </button>
                  <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2">
                    <NavLink to={"/pastes/" + paste._id}>View</NavLink>
                  </button>
                  <button
                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
                    onClick={() => handleDelete(paste._id)}
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste.content);
                      toast.success("Content copied to Clipboard");
                    }}
                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
                  >
                    Copy
                  </button>
                  <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2">
                    Share
                  </button>
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
}

export default Paste;
