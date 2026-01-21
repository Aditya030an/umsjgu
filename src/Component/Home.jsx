

import React from "react";

const semesterData = {
  "Semester 1": [
    {
      course: "L-CT-0038 / Legal Principles of Tort",
      internal: 35,
      maxInternal: 50,
      external: 27,
      maxExternal: 50,
      total: 62,
      totalMax: 100,
      remarks: "-",
      grade: "B+",
    },
    {
      course: "L-CA-0017 / Political and Legal Thought",
      internal: 25,
      maxInternal: 50,
      external: 25.5,
      maxExternal: 50,
      total: 51,
      totalMax: 100,
      remarks: "-",
      grade: "B-",
    },
    {
      course: "L-CT-0037 / Introduction to Worlds Legal Systems",
      internal: 25,
      maxInternal: 50,
      external: 19,
      maxExternal: 50,
      total: 44,
      totalMax: 100,
      remarks: "-",
      grade: "P2",
    },
    {
      course: "L-CA-0016 / Legal English",
      internal: 37,
      maxInternal: 50,
      external: 26,
      maxExternal: 50,
      total: 63,
      totalMax: 100,
      remarks: "-",
      grade: "B+",
    },
    {
        course: "L-CT-0015 / Introduction to Logic",
        internal: 38,
        maxInternal: 50,
        external: 41,
        maxExternal: 50,
        total: 79,
        totalMax: 100,
        remarks: "-",
        grade: "A+",
      },
  ],
  "Semester 2": [
    {
      course:
        "L-CT-0039 / History of Courts, Legislature & Legal Profession in India",
      internal: 36,
      maxInternal: 50,
      external: 32,
      maxExternal: 50,
      total: 68,
      totalMax: 100,
      remarks: "-",
      grade: "A-",
    },
    {
      course: "L-CA-0020 / Political Economic Theory",
      internal: 31,
      maxInternal: 50,
      external: 26,
      maxExternal: 50,
      total: "59 (M)",
      totalMax: 100,
      remarks:
        "The Moderation Committee recommends an across-the-board addition of 2 marks",
      grade: "B",
    },
    {
      course: "L-CA-0019 / Theory and Practice of Contracts in India",
      internal: 27.75,
      maxInternal: 50,
      external: 25,
      maxExternal: 50,
      total: 53,
      totalMax: 100,
      remarks: "-",
      grade: "B-",
    },
    {
      course: "L-CA-0022 / Legal Research and Methodology",
      internal: 37,
      maxInternal: 50,
      external: 23,
      maxExternal: 50,
      total: 60,
      totalMax: 100,
      remarks: "-",
      grade: "B+",
    },
    {
        course: "L-CA-0018 / Introduction to Constitution of India",
        internal: 33.5,
        maxInternal: 50,
        external: 15,
        maxExternal: 50,
        total: "50 (M)",
        totalMax: 100,
        remarks: "JGLS MOD 2 Marks",
        grade: "B-",
      },
  ],
  "Semester 3": [
    {
      course: "L-CA-0012 / Gender and Society",
      internal: 42.5,
      maxInternal: 50,
      external: 35,
      maxExternal: 50,
      total: 78,
      totalMax: 100,
      remarks: "-",
      grade: "A+",
    },
    {
      course: "L-CA-0026 / International Law and Relation",
      internal: 40,
      maxInternal: 50,
      external: 22.5,
      maxExternal: 50,
      total: 63,
      totalMax: 100,
      remarks: "-",
      grade: "B+",
    },
    {
      course: "L-CA-0025 / Criminal Justice System in India",
      internal: 35,
      maxInternal: 50,
      external: 32,
      maxExternal: 50,
      total: 67,
      totalMax: 100,
      remarks: "-",
      grade: "A-",
    },
    {
      course: "L-CA-0024 / Conflicts of Laws",
      internal: 39,
      maxInternal: 50,
      external: 17,
      maxExternal: 50,
      total: 56,
      totalMax: 100,
      remarks: "-",
      grade: "B",
    },
    {
      course: "L-CA-0023 / Commercial Transaction",
      internal: 37.5,
      maxInternal: 50,
      external: 22.5,
      maxExternal: 50,
      total: "60 (M)",
      totalMax: 100,
      remarks: "-",
      grade: "B+",
    },
  ],
  "Semester 4": [
    {
      course: "L-CA-0031 / Administrative Framework in India",
      internal: 25,
      maxInternal: 50,
      external: 37,
      maxExternal: 50,
      total: 62,
      totalMax: 100,
      remarks: "-",
      grade: "B+",
    },
    {
      course: "L-CA-0030 / Foundations of Human Rights",
      internal: 28,
      maxInternal: 50,
      external: 37.5,
      maxExternal: 50,
      total: 66,
      totalMax: 100,
      remarks: "-",
      grade: "A-",
    },
    {
      course: "L-CA-0029 / Legal Protection of Environment",
      internal: 23,
      maxInternal: 50,
      external: 40,
      maxExternal: 50,
      total: 63,
      totalMax: 100,
      remarks: "-",
      grade: "B+",
    },
    {
      course: "L-CA-0028 / Corporate Governance in India",
      internal: 35,
      maxInternal: 50,
      external: 40,
      maxExternal: 50,
      total: 75,
      totalMax: 100,
      remarks: "-",
      grade: "A+",
    },
    {
      course: "L-CA-0027 / Constitutional Theory",
      internal: 32.5,
      maxInternal: 50,
      external: 39,
      maxExternal: 50,
      total: 72,
      totalMax: 100,
      remarks: "-",
      grade: "A",
    },
  ],
"Semester 5": [
  {
    course: "L-EL-0588 / ASEAN Law, Policy, and Governance",
    internal: 46,
    maxInternal: 70,
    external: 19,
    maxExternal: 30,
    total: 65,
    totalMax: 100,
    remarks: "-",
    grade: "A-",
  },
  {
    course: "L-CA-0034 / Financial Market Regulation",
    internal: 33,
    maxInternal: 50,
    external: 37,
    maxExternal: 50,
    total: 70,
    totalMax: 100,
    remarks: "-",
    grade: "A",
  },
  {
    course: "L-CA-0033 / Cross-Border Trade and Investment",
    internal: 32.5,
    maxInternal: 50,
    external: 31,
    maxExternal: 50,
    total: 64,
    totalMax: 100,
    remarks: "-",
    grade: "B+",
  },
  {
    course: "M.A.(DLB)0498 / India's Role in UN Peace Keeping",
    internal: 44,
    maxInternal: 60,
    external: 34,
    maxExternal: 40,
    total: 78,
    totalMax: 100,
    remarks: "-",
    grade: "A+",
  },
  {
    course: "M.A.(DLB)0731 / EU Indo-Pacific Strategy",
    internal: 48,
    maxInternal: 70,
    external: 21,
    maxExternal: 30,
    total: 69,
    totalMax: 100,
    remarks: "-",
    grade: "A-",
  }
]
};

const Home = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-64 h-screen bg-gray-100 p-4 space-y-4 text-gray-700">
        <div className="font-semibold text-lg mb-4">Dashboard</div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span>📁</span> Grade Administration
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
            <span>📄</span> Letter Grade Report
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span>🗑️</span> Archive
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-50 min-h-screen">
        <div className="bg-white shadow rounded-lg p-6">
          <h1 className="text-xl font-semibold mb-1">
            JGU UMS: View Letter Grade Report
          </h1>
          <p className="text-sm text-gray-500 mb-4">
            Dashboard / Grade Administration /{" "}
            <span className="text-blue-600">Letter Grade Report</span>
          </p>

          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mb-6">
            Download Report
          </button>

          {Object.entries(semesterData).map(([semester, courses]) => (
            <div key={semester} className="mb-10">
              <h2 className="text-lg font-semibold mb-3">{semester}</h2>
              <div className="overflow-auto rounded border border-gray-200">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="px-4 py-2">Course Name</th>
                      <th className="px-4 py-2">Internal Marks</th>
                      <th className="px-4 py-2">Max Marks</th>
                      <th className="px-4 py-2">External Marks</th>
                      <th className="px-4 py-2">Max Marks</th>
                      <th className="px-4 py-2">Total</th>
                      <th className="px-4 py-2">Max Marks</th>
                      <th className="px-4 py-2">Remarks</th>
                      <th className="px-4 py-2">Letter Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course, index) => (
                      <tr
                        key={index}
                        className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="px-4 py-2">{course.course}</td>
                        <td className="px-4 py-2">{course.internal}</td>
                        <td className="px-4 py-2">{course.maxInternal}</td>
                        <td className="px-4 py-2">{course.external}</td>
                        <td className="px-4 py-2">{course.maxExternal}</td>
                        <td className="px-4 py-2">{course.total}</td>
                        <td className="px-4 py-2">{course.totalMax}</td>
                        <td className="px-4 py-2">{course.remarks}</td>
                        <td className="px-4 py-2 font-semibold">
                          {course.grade}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;