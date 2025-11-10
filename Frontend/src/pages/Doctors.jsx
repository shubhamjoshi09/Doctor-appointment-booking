import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext);

  // ✅ Ensure doctors exist before filtering
  useEffect(() => {
    if (!doctors) return;
    const applyFilter = () => {
      if (speciality) {
        setFilterDoc(
          doctors.filter(
            (doc) =>
              doc.speciality?.toLowerCase() === speciality.toLowerCase()
          )
        );
      } else {
        setFilterDoc(doctors);
      }
    };
    applyFilter();
  }, [doctors, speciality]);

  const specialities = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist",
  ];

  return (
    <div className="px-4 sm:px-8 md:px-10 my-10 text-gray-800">
      <p className="text-gray-600 mb-6 text-sm sm:text-base">
        Browse through the doctors by specialty.
      </p>

      {/* Mobile Filter Button */}
      <button
        className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${
          showFilter ? "bg-[#5f6fff] text-white" : ""
        }`}
        onClick={() => setShowFilter((prev) => !prev)}
      >
        Filters
      </button>

      <div className="flex flex-col sm:flex-row items-start gap-6 mt-4">
        {/* Left Side - Speciality Filter */}
        <div
          className={`flex-col gap-3 text-sm text-gray-700 ${
            showFilter ? "flex" : "hidden sm:flex"
          }`}
        >
          {specialities.map((item, index) => (
            <p
              key={index}
              onClick={() => navigate(`/doctors/${item}`)}
              className={`pl-4 py-2 pr-16 border border-gray-300 rounded-lg cursor-pointer hover:bg-blue-100 transition-all ${
                speciality?.toLowerCase() === item.toLowerCase()
                  ? "bg-blue-500 text-white"
                  : ""
              }`}
            >
              {item}
            </p>
          ))}
          {/* Add “Show All” option */}
          <p
            onClick={() => navigate("/doctors")}
            className={`pl-4 py-2 pr-16 border border-gray-300 rounded-lg cursor-pointer hover:bg-blue-100 transition-all ${
              !speciality ? "bg-blue-500 text-white" : ""
            }`}
          >
            Show All
          </p>
        </div>

        {/* Right Side - Doctors List */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filterDoc && filterDoc.length > 0 ? (
            filterDoc.map((item) => (
              <div
                key={item._id}
                onClick={() => navigate(`/appointment/${item._id}`)}
                className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <img
                  className="w-full h-48 object-cover bg-blue-50"
                  src={item.image}
                  alt={item.name}
                />
                <div className="p-4">
                  <div className="flex items-center gap-2 text-sm text-blue-500 mb-1">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <p>Available</p>
                  </div>
                  <p className="text-gray-800 text-lg font-semibold">
                    {item.name}
                  </p>
                  <p className="text-gray-600 text-sm">{item.speciality}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              No doctors found for this specialty.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
