import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router";
import Paste from "./Paste";
import { useDispatch, useSelector } from "react-redux";
import { addPaste, updatePaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";

function ViewPaste() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState();
  const { id } = useParams();
  const dispatch = useDispatch();

  const pastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (id) {
      const paste = pastes.find((p) => p._id === id);
      setTitle(paste.title);
      setContent(paste.content);
    }
  }, [id]);

  return (
    <div className="mt-8">
      <div className="flex flex-row place-content-between">
        <input
          type="text"
          className="block w-3/4 p-4 ps-5 text-2xl text-gray-900 border-2 border-black rounded-lg bg-gray-300"
          placeholder="Enter title here"
          value={title}
          disabled
        />
      </div>
      <div>
        <textarea
          placeholder="Enter content here"
          value={content}
          rows={30}
          disabled
          className="resize-none mt-4 block p-3 w-11/12 text-md text-gray-800 bg-gray-300 rounded-lg border-2 border-black"
        />
      </div>
    </div>
  );
}

export default ViewPaste;
