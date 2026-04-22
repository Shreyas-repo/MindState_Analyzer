import React from "react";
import { Link } from "react-router-dom";
import "react-circular-progressbar/dist/styles.css";

function Result() {
  let percentage = localStorage.getItem("result");//[35, 20, 45, 60, 75, 90, 15, 30, 55, 70];
  let metadata = localStorage.getItem("result_metadata") ? JSON.parse(localStorage.getItem("result_metadata")) : null;
  let overall = 0;
  
  // Debug: Log metadata to console
  console.log("Result component - metadata:", metadata);
  console.log("Result component - percentage:", percentage);
  console.log("Result component - localStorage metadata:", localStorage.getItem("result_metadata"));
  
  // Handle case where result is not available or invalid
  if (!percentage) {
    return (
      <div className="flex items-center justify-center">
        <div className="bg-blue-100 p-8 rounded-lg shadow-lg">
          <h2 className="text-xl text-blue-800 font-semibold">No Results Available</h2>
          <p className="text-blue-600">Please complete the mental health test to see your results.</p>
          <Link to="/quiz" className="text-blue-500 hover:underline mt-4 block">
            Take the Test
          </Link>
          <button 
            onClick={() => {
              // Test with sample data
              localStorage.setItem("result", "1,2,3,4,5,6,7,8,9,10,11");
              localStorage.setItem("result_metadata", JSON.stringify({
                analysis_type: 'partial',
                completion_rate: 0.91,
                confidence_score: 0.95,
                answered_dimensions: [0,1,2,3,4,5,6,7,8,9],
                skipped_dimensions: [10],
                total_questions: 11
              }));
              window.location.reload();
            }}
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded text-sm"
          >
            Test: Load Sample Partial Data
          </button>
        </div>
      </div>
    );
  }
  
  try {
    percentage = percentage.split(",");
    console.log(typeof(percentage));
    console.log(percentage);
    
    // Ensure we have enough elements
    if (percentage.length < 11) {
      throw new Error("Invalid result format");
    }
    
    overall = percentage[10];
    percentage.splice(9,2);
  } catch (error) {
    console.error("Error parsing results:", error);
    return (
      <div className="flex items-center justify-center">
        <div className="bg-blue-100 p-8 rounded-lg shadow-lg">
          <h2 className="text-xl text-blue-800 font-semibold">Error Loading Results</h2>
          <p className="text-blue-600">There was an error loading your results. Please take the test again.</p>
          <Link to="/quiz" className="text-blue-500 hover:underline mt-4 block">
            Retake the Test
          </Link>
        </div>
      </div>
    );
  }
  
  // Helper function to get confidence level color
  const getConfidenceColor = (score) => {
    if (score >= 0.8) return 'bg-green-100 text-green-800';
    if (score >= 0.6) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };
  
  // Helper function to get confidence label
  const getConfidenceLabel = (score) => {
    if (score >= 0.8) return 'High Confidence';
    if (score >= 0.6) return 'Medium Confidence';
    return 'Low Confidence';
  };
  const characteristics = [
    "Somatization",
    "Obsessive Compulsive Disorder",
    "Interpersonal Sensitivity",
    "Depression",
    "Anxiety",
    "Hostility",
    "Phobic Anxiety",
    "Paranoid Ideation",
    "Psychoticism",
  ];

  return (
    <>
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Mental Health Assessment Results</h2>
        
        {/* Display metadata if available */}
        {metadata && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            {/* Debug info */}
            <div className="mb-2 p-2 bg-red-100 text-red-800 text-xs">
              DEBUG: Metadata exists: {metadata ? 'YES' : 'NO'}
              {metadata && (
                <span>
                  Type: {metadata.analysis_type}, Completion: {metadata.completion_rate}, Confidence: {metadata.confidence_score}
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-600">Completion Rate:</span>
                <div className="flex items-center mt-1">
                  <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${metadata.completion_rate * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold">{Math.round(metadata.completion_rate * 100)}%</span>
                </div>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-600">Analysis Type:</span>
                <div className="mt-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    metadata.analysis_type === 'full' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                  }`}>
                    {metadata.analysis_type === 'full' ? 'Complete Analysis' : 'Partial Analysis'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-3">
              <span className="text-sm font-medium text-gray-600">Confidence Level:</span>
              <div className="mt-1">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(metadata.confidence_score)}`}>
                  {getConfidenceLabel(metadata.confidence_score)} ({Math.round(metadata.confidence_score * 100)}%)
                </span>
              </div>
            </div>
            
            {metadata.analysis_type === 'partial' && (
              <div className="mt-3 p-3 bg-yellow-50 rounded border border-yellow-200">
                <p className="text-sm text-yellow-800">
                  <strong>Partial Analysis:</strong> Some questions were skipped. Results are based on available data and may have reduced accuracy.
                </p>
                <div className="mt-2 text-xs text-yellow-700">
                  Answered: {metadata.answered_dimensions.length + 1} of {metadata.total_questions} questions
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Always show debug info if no metadata */}
        {!metadata && (
          <div className="mb-6 p-4 bg-red-100 rounded-lg border border-red-200">
            <div className="text-red-800 text-sm">
              <strong>DEBUG:</strong> No metadata found in localStorage
              <br />Raw metadata: {localStorage.getItem("result_metadata")}
            </div>
            <button 
              onClick={() => {
                const testMetadata = {
                  analysis_type: 'partial',
                  completion_rate: 0.91,
                  confidence_score: 0.95,
                  answered_dimensions: [0,1,2,3,4,5,6,7,8,9],
                  skipped_dimensions: [10],
                  total_questions: 11
                };
                localStorage.setItem("result_metadata", JSON.stringify(testMetadata));
                window.location.reload();
              }}
              className="mt-2 bg-blue-500 text-white px-4 py-2 rounded text-sm"
            >
              Test: Load Sample Metadata
            </button>
          </div>
        )}
        
        <div className="space-y-4">
          {characteristics.map((char, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">{char}</span>
                <span className="text-sm text-gray-600">{percentage[index]}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${percentage[index]}%` }}
                ></div>
              </div>
            </div>
          ))}
          
          <div className="mt-6 p-4 bg-gray-100 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Overall Score: {overall}%</h3>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-purple-600 h-3 rounded-full"
                style={{ width: `${overall}%` }}
              ></div>
            </div>
          </div>
        </div>
        
        {/* Action buttons for partial analysis */}
        {metadata && metadata.analysis_type === 'partial' && (
          <div className="mt-6 flex gap-4">
            <button 
              onClick={() => {
                // Try to get original responses first
                let responsesToStore = null;
                const originalResponses = localStorage.getItem('originalResponses');
                
                if (originalResponses) {
                  // Use the original responses from when the quiz was taken
                  responsesToStore = JSON.parse(originalResponses);
                  console.log('Using original responses:', responsesToStore);
                } else {
                  // Fallback: reconstruct from metadata if original responses aren't available
                  responsesToStore = Array(53).fill(null);
                  
                  // Mark answered questions based on metadata
                  if (metadata.answered_dimensions) {
                    metadata.answered_dimensions.forEach(index => {
                      // Ensure index is within bounds for a 53-question array
                      if (index < 53) {
                        responsesToStore[index] = 1;
                      }
                    });
                  }
                  
                  console.log('Reconstructed responses from metadata:', responsesToStore);
                  console.log('Answered dimensions from metadata:', metadata.answered_dimensions);
                  console.log('Skipped dimensions from metadata:', metadata.skipped_dimensions);
                }
                
                // Store responses for resume
                localStorage.setItem('userResponses', JSON.stringify(responsesToStore));
                console.log('Stored responses for resume:', responsesToStore);
                
                // Navigate to quiz in resume mode
                window.location.href = '/quiz?resume=true';
                
                // Clear any existing resume flag to prevent loops
                setTimeout(() => {
                  const url = new URL(window.location.href);
                  url.searchParams.delete('resume');
                  window.history.replaceState({}, '', url.pathname + url.search);
                }, 100);
              }}
              className="flex-1 bg-blue-500 text-white py-2 px-4 rounded text-center hover:bg-blue-600"
            >
              Complete Missing Questions
            </button>
            <Link to="/result" className="flex-1 bg-gray-500 text-white py-2 px-4 rounded text-center hover:bg-gray-600">
              View Detailed Analysis
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export default Result;
