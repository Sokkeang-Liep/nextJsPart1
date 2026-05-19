
"use client";

import { useEffect, useState } from "react";
import { blogTypeDummyApi } from "./BlogComponentDummy";

export default function BlogDetailDummy({ id }: { id: string }) {
  const [blog, setBlog] = useState<blogTypeDummyApi | null>(null);

  useEffect(() => {
    async function getAllBlog() {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BASE_URL + `/posts/${id}`
      );
      const data = await res.json();
      setBlog(data);
    }

    getAllBlog();
  }, [id]);

  return (
    <div className="flex justify-center p-6">
      
      <div className="w-96 bg-white dark:bg-slate-700 border border-gray-300 dark:border-gray-600 rounded-lg p-5 shadow-md">
        
        {/* ID */}
        <p className="text-xs text-gray-500 mb-2">
          ID: {blog?.id}
        </p>

        {/* Title */}
        <h1 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
          Title: {blog?.title}
        </h1>

        {/* Body */}
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          Body: {blog?.body}
        </p>

      </div>

    </div>
  );
}