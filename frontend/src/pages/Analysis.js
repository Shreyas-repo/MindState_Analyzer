import React from "react";
import DatamapsIndia from "react-datamaps-india";
import "./MapCharts.css";
import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";
import State from "./State";
import { useEffect, useState, useRef } from "react";
import { Chart } from "chart.js/auto";

const ChartComponent = ({ data, label, loading }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext("2d");

      if (ctx.chart) {
        ctx.chart.destroy();
      }

      ctx.chart = new Chart(ctx, {
        type: "line",
        data: {
          labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "June",
            "July",
            "Aug",
            "Sept",
            "Oct",
            "Nov",
            "Dec",
          ],
          datasets: data,
        },
        options: {
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
            },
          },
          legend: {
            display: false,
          },
        },
      });
    }
  }, [data]);

  return (
    <div className="container mx-auto mt-6">
      <div className="chart mb-6">
        {loading ? (
          <div className="flex justify-center items-center h-96">
            <div className="text-blue-600">Loading analysis data...</div>
          </div>
        ) : (
          <canvas ref={chartRef} width={600} height={400}></canvas>
        )}
      </div>
    </div>
  );
};

const Analysis = () => {
  const [chartData, setChartData] = useState([]);
  const [activeChart, setActiveChart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedGender, setSelectedGender] = useState(2); // 2 = All, 1 = Male, 0 = Female
  const [selectedAgeRange, setSelectedAgeRange] = useState({ start: -1, end: -1 }); // -1 = All ages
  const [selectedState, setSelectedState] = useState("all");

  // Function to fetch data from backend API
  const fetchAnalysisData = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("state", selectedState);
      formData.append("gender", selectedGender.toString());
      formData.append("start_age", selectedAgeRange.start.toString());
      formData.append("end_age", selectedAgeRange.end.toString());

      const response = await fetch("http://localhost:5000/getstat", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch analysis data");
      }

      const data = await response.json();
      if (data.success && data.reports) {
        // Transform backend data to Chart.js format
        const transformedData = transformBackendData(data.reports);
        setChartData(transformedData);
      }
    } catch (error) {
      console.error("Error fetching analysis data:", error);
      // Fallback to default data if API fails
      setChartData(getDefaultChartData());
    } finally {
      setLoading(false);
    }
  };

  // Transform backend data to Chart.js format
  const transformBackendData = (reports) => {
    const mentalHealthMetrics = [
      "Somatization", "Obsessive Compulsive", "Interpersonal Sensitivity",
      "Depression", "Anxiety", "Hostility", "Phobic Anxiety", 
      "Paranoid Ideation", "Psychoticism", "Overall"
    ];

    return mentalHealthMetrics.map((metric, index) => ({
      label: metric,
      data: reports.map(monthData => monthData[index] || 0),
      fill: "origin",
      backgroundColor: `rgba(${index * 25}, ${100 + index * 15}, ${200 - index * 10}, 0.2)`,
      borderColor: `rgba(${index * 25}, ${100 + index * 15}, ${200 - index * 10}, 1)`,
      borderWidth: 3,
      hidden: index > 0, // Only show the first metric by default
    }));
  };

  // Default chart data as fallback
  const getDefaultChartData = () => [
    {
      label: "Overall",
      data: [50, 55, 45, 60, 52, 48, 58, 54, 49, 51, 53],
      fill: "origin",
      backgroundColor: "rgba(0, 123, 255, 0.2)",
      borderColor: "rgba(0, 123, 255, 1)",
      borderWidth: 3,
    }
  ];

  // Fetch data when component mounts or filters change
  useEffect(() => {
    fetchAnalysisData();
  }, [selectedState, selectedGender, selectedAgeRange]);

  const handleChartSwitch = (chartType) => {
    setActiveChart(chartType);
    
    // Update filters based on selection
    if (chartType === "Male") {
      setSelectedGender(1); // Male
    } else if (chartType === "Female") {
      setSelectedGender(0); // Female
    } else if (chartType === "All") {
      setSelectedGender(2); // All
    } else if (chartType === "Zero") {
      setSelectedAgeRange({ start: 0, end: 20 });
    } else if (chartType === "Twenty") {
      setSelectedAgeRange({ start: 20, end: 40 });
    } else if (chartType === "Forty") {
      setSelectedAgeRange({ start: 40, end: 60 });
    } else if (chartType === "Sixty") {
      setSelectedAgeRange({ start: 60, end: 80 });
    } else if (chartType === "Eighty") {
      setSelectedAgeRange({ start: 80, end: 100 });
    } else if (chartType === "AllAge") {
      setSelectedAgeRange({ start: -1, end: -1 }); // All ages
    }
    
    // Data will be fetched automatically by useEffect
  };
  // const [selectedState, setSelectedState] = useState("");

  // const handleStateClick = (stateName) => {
  //   // Handle the state click here
  //   console.log(`Selected State: ${stateName}`);
  //   // You can perform additional actions based on the selected state
  //   setSelectedState(stateName);
  // };
  const [finalSelectedState, setFinalSelectedState] = useState(null);

  const handleClick = () => {
    // Your click event logic goes here
    // console.log("Div clicked!");
    setFinalSelectedState(selectedState); // Assuming finalSelectedState is a local variable
  };

  return (
    <>
      <Navigation />

      <div className="grid grid-cols-2 gap-4">
        <div>
          {/* First Column */}
          <div className="grid grid-cols-2 gap-2 ">
            <div className="col-span-1">
              <div style={{ position: "relative" }} onClick={handleClick}>
                <DatamapsIndia
                  style={{ postion: "relative", left: "25%" }}
                  regionData={{
                    "Andaman & Nicobar Island": {
                      value: 150,
                    },
                    "Andhra Pradesh": {
                      value: 470,
                    },
                    "Arunanchal Pradesh": {
                      value: 248,
                    },
                    Assam: {
                      value: 528,
                    },
                    Bihar: {
                      value: 755,
                    },
                    Chandigarh: {
                      value: 95,
                    },
                    Chhattisgarh: {
                      value: 1700,
                    },
                    Delhi: {
                      value: 1823,
                    },
                    Goa: {
                      value: 508,
                    },
                    Gujarat: {
                      value: 624,
                    },
                    Haryana: {
                      value: 1244,
                    },
                    "Himachal Pradesh": {
                      value: 640,
                    },
                    "Jammu & Kashmir": {
                      value: 566,
                    },
                    Jharkhand: {
                      value: 814,
                    },
                    Karnataka: {
                      value: 2482,
                    },
                    Kerala: {
                      value: 899,
                    },
                    Lakshadweep: {
                      value: 15,
                    },
                    "Madhya Pradesh": {
                      value: 1176,
                    },
                    Maharashtra: {
                      value: 727,
                    },
                    Manipur: {
                      value: 314,
                    },
                    Meghalaya: {
                      value: 273,
                    },
                    Mizoram: {
                      value: 306,
                    },
                    Nagaland: {
                      value: 374,
                    },
                    Odisha: {
                      value: 395,
                    },
                    Puducherry: {
                      value: 245,
                    },
                    Punjab: {
                      value: 786,
                    },
                    Rajasthan: {
                      value: 1819,
                    },
                    Sikkim: {
                      value: 152,
                    },
                    "Tamil Nadu": {
                      value: 2296,
                    },
                    Telangana: {
                      value: 467,
                    },
                    Tripura: {
                      value: 194,
                    },
                    "Uttar Pradesh": {
                      value: 2944,
                    },
                    Uttarakhand: {
                      value: 1439,
                    },
                    "West Bengal": {
                      value: 1321,
                    },
                    // ... (your region data here)
                  }}
                  hoverComponent={({ value }) => {
                    // console.log(value.value);
                    setSelectedState(value.name);
                    return (
                      <div>
                        <div>
                          {value.name}: {value.value} applied
                        </div>
                      </div>
                    );
                  }}
                  mapLayout={{
                    // title: "Statewise Analysis for Mental Health",
                    legendTitle: "Number of applicants",
                    startColor: "#b3d1ff",
                    endColor: "#005ce6",
                    hoverTitle: "Count",
                    noDataColor: "#f5f5f5",
                    borderColor: "#8D8D8D",
                    hoverColor: "blue",
                    hoverBorderColor: "green",
                    height: 10,
                    weight: 50,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Second Column */}
        <div className="col-span-1 flex justify-center items-center mt-1000 mr-10 ">
          <div className="p-4  rounded-lg shadow-md text-center ">
            {/* ChartComponent and age buttons */}
            <div className="container mx-auto mt-6">
              {/* Dropdown menu for Indian states */}
              <div className="flex justify-center space-x-4 mb-4">
                <label id="stateSelect" className="py-2 px-4 text-gray-700">
                  Selected State:
                </label>
                <label
                  id="stateSelect"
                  className="py-2 px-4 rounded-md bg-blue-100 text-gray-700"
                >
                  {finalSelectedState || "No state selected"}
                </label>
              </div>
              <div className="flex justify-center space-x-4 mb-4">
                <h2>Gender:</h2>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "All"
                      ? "bg-green-300 text-blue-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("All")}
                >
                  All
                </button>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "Male"
                      ? "bg-green-300 text-blue-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("Male")}
                >
                  Male
                </button>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "Female"
                      ? "bg-green-300 text-red-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("Female")}
                >
                  Female
                </button>
              </div>
            </div>

            <ChartComponent data={chartData} label={activeChart} loading={loading} />
            <div className="container mx-auto mt-6">
              <div className="flex justify-center space-x-4 mb-4">
                <h2>Age:</h2>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "AllAge"
                      ? "bg-green-300 text-green-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("AllAge")}
                >
                  All
                </button>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "Zero"
                      ? "bg-green-300 text-green-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("Zero")}
                >
                  0-20
                </button>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "Twenty"
                      ? "bg-green-300 text-yellow-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("Twenty")}
                >
                  20-40
                </button>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "Forty"
                      ? "bg-green-300 text-purple-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("Forty")}
                >
                  40-60
                </button>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "Sixty"
                      ? "bg-green-300 text-pink-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("Sixty")}
                >
                  60-80
                </button>
                <button
                  className={`py-2 px-4 rounded-md ${
                    activeChart === "Eighty"
                      ? "bg-green-300 text-pink-1000"
                      : "bg-blue-300 text-gray-700"
                  }`}
                  onClick={() => handleChartSwitch("Eighty")}
                >
                  80-100
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Analysis;