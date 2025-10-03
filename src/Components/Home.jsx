import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import Paste from "./Paste";
import { useDispatch, useSelector } from "react-redux";
import { addPaste, updatePaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";

function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchId = searchParams.get("pasteId");
  const dispatch = useDispatch();

  const pastes = useSelector((state) => state.paste.pastes);
  useEffect(() => {
    if (searchId) {
      const paste = pastes.find((p) => p._id === searchId);
      setTitle(paste.title);
      setContent(paste.content);
    }
  }, [searchId]);

  const createPaste = () => {
    if (title == "" || content == "") {
      toast.error("Title or Content is empty");
      return false;
    } else {
      const paste = {
        title: title,
        content,
        _id: searchId || Date.now().toString(10),
        createdAt: new Date().toISOString(),
      };

      if (searchId) {
        // Update Paste
        dispatch(updatePaste(paste));
      } else {
        // Create Paste
        dispatch(addPaste(paste));
      }
      setTitle("");
      setContent("");
      setSearchParams({});
    }
  };
  return (
    <div className="mt-8">
      <div className="flex flex-row place-content-between">
        {/* <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
          <svg
            className="w-4 h-4 text-gray-500 dark:text-gray-400"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
            />
          </svg>
        </div> */}
        <input
          type="text"
          className="block w-3/4 p-4 ps-5 text-2xl text-gray-900 border-2 border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-blue-500 focus:border-blue-500 "
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          onClick={createPaste}
          type="submit"
          className="text-white cursor-pointer duration-200 hover:scale-110 active:scale-75 bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-xl text-lg p-3"
        >
          {searchId ? "Update Paste" : "Create Paste"}
        </button>
      </div>
      <div>
        <textarea
          placeholder="Enter content here"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={30}
          className="resize-none mt-4 block p-3 w-11/12 text-md text-gray-800 bg-white rounded-lg border border-black-300 focus:border-red-500 "
        />
      </div>
    </div>
  );
}

export default Home;
