// import React, { useState } from "react";

// const ProfilePage = () => {
//   const [activeTab, setActiveTab] = useState("about");

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Top Header */}
//       <div className="bg-blue-700 h-14 w-full" />

//       <div className="max-w-6xl mx-auto px-6 py-6">
//         {/* Breadcrumb */}
//         <div className="mb-6">
//           <h1 className="text-2xl font-semibold text-gray-800">
//             Sampada mishra
//           </h1>
//           <p className="text-sm text-blue-600">
//             Dashboard <span className="text-gray-400">/</span> Profile
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {/* LEFT PROFILE CARD */}
//           <div className="bg-white rounded-lg shadow p-6 text-center">
//             <div className="w-28 h-28 mx-auto rounded-full bg-gray-200 flex items-center justify-center">
//               <svg
//                 className="w-16 h-16 text-gray-400"
//                 fill="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
//               </svg>
//             </div>

//             <h2 className="mt-4 text-lg font-medium text-gray-800 underline">
//               Sampada mishra
//             </h2>

//             <div className="flex justify-center gap-4 mt-4 text-gray-400">
//               <span>ⓢ</span>
//               <span>Y</span>
//               <span>🪟</span>
//             </div>
//           </div>

//           {/* RIGHT CONTENT */}
//           <div className="md:col-span-2 bg-white rounded-lg shadow p-6">
//             {/* Tabs */}
//             <div className="flex gap-8 border-b mb-6">
//               <button
//                 onClick={() => setActiveTab("about")}
//                 className={`pb-2 text-sm font-medium ${
//                   activeTab === "about"
//                     ? "text-blue-600 border-b-2 border-blue-600"
//                     : "text-gray-500"
//                 }`}
//               >
//                 About Me
//               </button>

//               <button
//                 onClick={() => setActiveTab("courses")}
//                 className={`pb-2 text-sm font-medium ${
//                   activeTab === "courses"
//                     ? "text-blue-600 border-b-2 border-blue-600"
//                     : "text-gray-500"
//                 }`}
//               >
//                 Courses
//               </button>
//             </div>

//             {/* TAB CONTENT */}
//             {activeTab === "about" && (
//               <div className="space-y-6">
//                 <div>
//                   <h3 className="text-sm font-semibold text-gray-700 underline">
//                     Department & Institution
//                   </h3>
//                   <p className="mt-2 text-gray-600 uppercase text-sm">
//                     JGLS OP JINDAL GLOBAL UNIVERSITY
//                   </p>
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-semibold text-gray-700 underline">
//                     Location
//                   </h3>
//                   <p className="mt-2 text-gray-600 text-sm">IN</p>
//                 </div>
//               </div>
//             )}

//             {activeTab === "courses" && (
//               <div className="text-gray-500 text-sm">
//                 No courses available.
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;




import React, { useState } from "react";
import pic from "./photos/pic.jpeg"

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Header */}
      <div className="bg-blue-700 h-14 w-full" />

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Breadcrumb */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            Sampada Mishra
          </h1>
          <p className="text-sm text-blue-600">
            Dashboard <span className="text-gray-400">/</span> Profile
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* LEFT PROFILE CARD */}
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <img
              src={pic}
              alt="Sampada Mishra"
              className="w-28 h-28 mx-auto rounded-full object-cover ring-2 ring-blue-600 ring-offset-2"
            />

            <h2 className="mt-4 text-lg font-medium text-gray-800 underline">
              Sampada Mishra
            </h2>

            <div className="flex justify-center gap-4 mt-4 text-gray-400">
              <span>ⓢ</span>
              <span>Y</span>
              <span>🪟</span>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2 bg-white rounded-lg shadow p-6">
            {/* Tabs */}
            <div className="flex gap-8 border-b mb-6">
              <button
                onClick={() => setActiveTab("about")}
                className={`pb-2 text-sm font-medium ${
                  activeTab === "about"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-500"
                }`}
              >
                About Me
              </button>

              <button
                onClick={() => setActiveTab("courses")}
                className={`pb-2 text-sm font-medium ${
                  activeTab === "courses"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-500"
                }`}
              >
                Courses
              </button>
            </div>

            {/* TAB CONTENT */}
            {activeTab === "about" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 underline">
                    Department & Institution
                  </h3>
                  <p className="mt-2 text-gray-600 uppercase text-sm">
                    JGLS OP JINDAL GLOBAL UNIVERSITY
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 underline">
                    Location
                  </h3>
                  <p className="mt-2 text-gray-600 text-sm">IN</p>
                </div>
              </div>
            )}

            {activeTab === "courses" && (
              <div className="text-gray-500 text-sm">
                No courses available.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;