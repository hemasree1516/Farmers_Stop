// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { FaCalendarAlt, FaSeedling, FaThermometerHalf, FaTint, FaLeaf, FaCalculator, FaFlask, FaChartLine, FaPlus, FaSpinner } from 'react-icons/fa';
// import './DashboardCard.css';

// const CropPlannerCard = () => {
//   const [activeCard, setActiveCard] = useState('yield');
//   const [loading, setLoading] = useState(false);
//   const [results, setResults] = useState({});

//   // API Base URL - Update this to match your backend
//   const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

//   // Yield Prediction State
//   const [yieldData, setYieldData] = useState({
//     Jstate: '',
//     Jdistrict: '',
//     Jseason: '',
//     Jcrops: '',
//     Jarea: ''
//   });

//   // Fertilizer Recommendation State
//   const [fertilizerData, setFertilizerData] = useState({
//     jsonn: '',
//     jsonp: '',
//     jsonk: '',
//     jsont: '',
//     jsonh: '',
//     jsonsm: '',
//     jsonsoil: '',
//     jsoncrop: ''
//   });

//   // Crop Recommendation State
//   const [cropData, setCropData] = useState({
//     n_params: '',
//     p_params: '',
//     k_params: '',
//     t_params: '',
//     h_params: '',
//     ph_params: '',
//     r_params: ''
//   });

//   const handleYieldChange = (e) => {
//     setYieldData({
//       ...yieldData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleFertilizerChange = (e) => {
//     setFertilizerData({
//       ...fertilizerData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleCropChange = (e) => {
//     setCropData({
//       ...cropData,
//       [e.target.name]: e.target.value
//     });
//   };

//   // API CALL FUNCTIONS
//   const calculateYield = async () => {
//     if (!yieldData.Jstate || !yieldData.Jdistrict || !yieldData.Jseason || !yieldData.Jcrops || !yieldData.Jarea) {
//       alert('Please fill all fields for yield prediction');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/crop-planner`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(yieldData)
//       });

//       const data = await response.json();

//       if (data.success) {
//         setResults(prev => ({
//           ...prev,
//           yield: data.data
//         }));
//       } else {
//         alert('Error: ' + data.error);
//       }
//     } catch (error) {
//       console.error('Error calculating yield:', error);
//       alert('Failed to calculate yield. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getFertilizerRecommendation = async () => {
//     if (!fertilizerData.jsonn || !fertilizerData.jsonp || !fertilizerData.jsonk || 
//         !fertilizerData.jsont || !fertilizerData.jsonh || !fertilizerData.jsonsm || 
//         !fertilizerData.jsonsoil || !fertilizerData.jsoncrop) {
//       alert('Please fill all fields for fertilizer recommendation');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/fertilizer-recommendation`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(fertilizerData)
//       });

//       const data = await response.json();

//       if (data.success) {
//         setResults(prev => ({
//           ...prev,
//           fertilizer: data.data
//         }));
//       } else {
//         alert('Error: ' + data.error);
//       }
//     } catch (error) {
//       console.error('Error getting fertilizer recommendation:', error);
//       alert('Failed to get fertilizer recommendation. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getCropRecommendation = async () => {
//     if (!cropData.n_params || !cropData.p_params || !cropData.k_params || 
//         !cropData.t_params || !cropData.h_params || !cropData.ph_params || 
//         !cropData.r_params) {
//       alert('Please fill all fields for crop recommendation');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/crop-recommendation`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(cropData)
//       });

//       const data = await response.json();

//       if (data.success) {
//         setResults(prev => ({
//           ...prev,
//           crop: data.data
//         }));
//       } else {
//         alert('Error: ' + data.error);
//       }
//     } catch (error) {
//       console.error('Error getting crop recommendation:', error);
//       alert('Failed to get crop recommendation. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const internalCards = [
//     {
//       id: 'yield',
//       title: 'Yield Prediction',
//       icon: <FaCalculator />,
//       color: 'var(--primary-green)'
//     },
//     {
//       id: 'fertilizer',
//       title: 'Fertilizer Recommendation',
//       icon: <FaFlask />,
//       color: 'var(--accent-blue)'
//     },
//     {
//       id: 'crop',
//       title: 'Crop Recommendation',
//       icon: <FaChartLine />,
//       color: 'var(--accent-yellow)'
//     },
//     {
//       id: 'future',
//       title: 'Future Expansion',
//       icon: <FaPlus />,
//       color: 'var(--accent-purple)'
//     }
//   ];

//   const renderYieldCard = () => (
//     <div className="internal-card-content">
//       <div className="form-section">
//         <h4>Input Parameters</h4>
//         <div className="form-grid">
//           <div className="form-group">
//             <label>State</label>
//             <select name="Jstate" value={yieldData.Jstate} onChange={handleYieldChange}>
//               <option value="">Select State</option>
//               <option value="Karnataka">Karnataka</option>
//               <option value="Maharashtra">Maharashtra</option>
//               <option value="Punjab">Punjab</option>
//               <option value="Haryana">Haryana</option>
//               <option value="Uttar Pradesh">Uttar Pradesh</option>
//               <option value="Tamil Nadu">Tamil Nadu</option>
//               <option value="West Bengal">West Bengal</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label>District</label>
//             <select name="Jdistrict" value={yieldData.Jdistrict} onChange={handleYieldChange}>
//               <option value="">Select District</option>
//               <option value="BAGALKOT">BAGALKOT</option>
//               <option value="BANGALORE">BANGALORE</option>
//               <option value="MYSORE">MYSORE</option>
//               <option value="PUNE">PUNE</option>
//               <option value="NASHIK">NASHIK</option>
//               <option value="AURANGABAD">AURANGABAD</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label>Season</label>
//             <select name="Jseason" value={yieldData.Jseason} onChange={handleYieldChange}>
//               <option value="">Select Season</option>
//               <option value="Kharif">Kharif</option>
//               <option value="Rabi">Rabi</option>
//               <option value="Zaid">Zaid</option>
//               <option value="Whole Year">Whole Year</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label>Crop</label>
//             <select name="Jcrops" value={yieldData.Jcrops} onChange={handleYieldChange}>
//               <option value="">Select Crop</option>
//               <option value="Rice">Rice</option>
//               <option value="Wheat">Wheat</option>
//               <option value="Maize">Maize</option>
//               <option value="Cotton">Cotton</option>
//               <option value="Sugarcane">Sugarcane</option>
//               <option value="Jowar">Jowar</option>
//               <option value="Bajra">Bajra</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label>Area (Hectares)</label>
//             <input
//               type="number"
//               name="Jarea"
//               value={yieldData.Jarea}
//               onChange={handleYieldChange}
//               placeholder="Enter area"
//               min="0"
//               step="0.1"
//             />
//           </div>
//         </div>
//         <button 
//           className="predict-button"
//           onClick={calculateYield}
//           disabled={loading}
//         >
//           {loading ? <FaSpinner className="spinner" /> : 'Predict Yield'}
//         </button>
//       </div>

//       <div className="result-section">
//         <h4>Production Prediction</h4>
//         <div className="result-display">
//           {results.yield ? (
//             <>
//               <div className="result-value">{JSON.stringify(results.yield)}</div>
//               <div className="result-unit">Prediction Result</div>
//             </>
//           ) : (
//             <>
//               <div className="result-value">--</div>
//               <div className="result-unit">Enter data and click predict</div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderFertilizerCard = () => (
//     <div className="internal-card-content">
//       <div className="form-section">
//         <h4>Soil & Environmental Parameters</h4>
//         <div className="form-grid">
//           <div className="form-group">
//             <label>Nitrogen (N)</label>
//             <input
//               type="number"
//               name="jsonn"
//               value={fertilizerData.jsonn}
//               onChange={handleFertilizerChange}
//               placeholder="kg/ha"
//               min="0"
//             />
//           </div>
//           <div className="form-group">
//             <label>Phosphorous (P)</label>
//             <input
//               type="number"
//               name="jsonp"
//               value={fertilizerData.jsonp}
//               onChange={handleFertilizerChange}
//               placeholder="kg/ha"
//               min="0"
//             />
//           </div>
//           <div className="form-group">
//             <label>Potassium (K)</label>
//             <input
//               type="number"
//               name="jsonk"
//               value={fertilizerData.jsonk}
//               onChange={handleFertilizerChange}
//               placeholder="kg/ha"
//               min="0"
//             />
//           </div>
//           <div className="form-group">
//             <label>Temperature (°C)</label>
//             <input
//               type="number"
//               name="jsont"
//               value={fertilizerData.jsont}
//               onChange={handleFertilizerChange}
//               placeholder="°C"
//             />
//           </div>
//           <div className="form-group">
//             <label>Humidity (%)</label>
//             <input
//               type="number"
//               name="jsonh"
//               value={fertilizerData.jsonh}
//               onChange={handleFertilizerChange}
//               placeholder="%"
//               min="0"
//               max="100"
//             />
//           </div>
//           <div className="form-group">
//             <label>Moisture (%)</label>
//             <input
//               type="number"
//               name="jsonsm"
//               value={fertilizerData.jsonsm}
//               onChange={handleFertilizerChange}
//               placeholder="%"
//               min="0"
//               max="100"
//             />
//           </div>
//           <div className="form-group">
//             <label>Soil Type</label>
//             <select name="jsonsoil" value={fertilizerData.jsonsoil} onChange={handleFertilizerChange}>
//               <option value="">Select Soil Type</option>
//               <option value="Sandy">Sandy</option>
//               <option value="Loamy">Loamy</option>
//               <option value="Clay">Clay</option>
//               <option value="Red">Red</option>
//               <option value="Black">Black</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label>Crop Type</label>
//             <select name="jsoncrop" value={fertilizerData.jsoncrop} onChange={handleFertilizerChange}>
//               <option value="">Select Crop</option>
//               <option value="Maize">Maize</option>
//               <option value="Rice">Rice</option>
//               <option value="Wheat">Wheat</option>
//               <option value="Cotton">Cotton</option>
//               <option value="Sugarcane">Sugarcane</option>
//               <option value="Paddy">Paddy</option>
//             </select>
//           </div>
//         </div>
//         <button 
//           className="predict-button"
//           onClick={getFertilizerRecommendation}
//           disabled={loading}
//         >
//           {loading ? <FaSpinner className="spinner" /> : 'Get Recommendation'}
//         </button>
//       </div>

//       <div className="result-section">
//         <h4>Recommended Fertilizer</h4>
//         <div className="result-display">
//           {results.fertilizer ? (
//             <>
//               <div className="result-value">{JSON.stringify(results.fertilizer)}</div>
//               <div className="result-unit">Fertilizer Recommendation</div>
//             </>
//           ) : (
//             <>
//               <div className="result-value">--</div>
//               <div className="result-unit">Enter data and get recommendation</div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderCropCard = () => (
//     <div className="internal-card-content">
//       <div className="form-section">
//         <h4>Environmental Parameters</h4>
//         <div className="form-grid">
//           <div className="form-group">
//             <label>Nitrogen (N)</label>
//             <input
//               type="number"
//               name="n_params"
//               value={cropData.n_params}
//               onChange={handleCropChange}
//               placeholder="kg/ha"
//               min="0"
//             />
//           </div>
//           <div className="form-group">
//             <label>Phosphorous (P)</label>
//             <input
//               type="number"
//               name="p_params"
//               value={cropData.p_params}
//               onChange={handleCropChange}
//               placeholder="kg/ha"
//               min="0"
//             />
//           </div>
//           <div className="form-group">
//             <label>Potassium (K)</label>
//             <input
//               type="number"
//               name="k_params"
//               value={cropData.k_params}
//               onChange={handleCropChange}
//               placeholder="kg/ha"
//               min="0"
//             />
//           </div>
//           <div className="form-group">
//             <label>Temperature (°C)</label>
//             <input
//               type="number"
//               name="t_params"
//               value={cropData.t_params}
//               onChange={handleCropChange}
//               placeholder="°C"
//             />
//           </div>
//           <div className="form-group">
//             <label>Humidity (%)</label>
//             <input
//               type="number"
//               name="h_params"
//               value={cropData.h_params}
//               onChange={handleCropChange}
//               placeholder="%"
//               min="0"
//               max="100"
//             />
//           </div>
//           <div className="form-group">
//             <label>pH Level</label>
//             <input
//               type="number"
//               name="ph_params"
//               value={cropData.ph_params}
//               onChange={handleCropChange}
//               placeholder="pH"
//               step="0.1"
//               min="0"
//               max="14"
//             />
//           </div>
//           <div className="form-group">
//             <label>Rainfall (mm)</label>
//             <input
//               type="number"
//               name="r_params"
//               value={cropData.r_params}
//               onChange={handleCropChange}
//               placeholder="mm"
//               min="0"
//             />
//           </div>
//         </div>
//         <button 
//           className="predict-button"
//           onClick={getCropRecommendation}
//           disabled={loading}
//         >
//           {loading ? <FaSpinner className="spinner" /> : 'Get Recommendation'}
//         </button>
//       </div>

//       <div className="result-section">
//         <h4>Recommended Crops</h4>
//         <div className="result-display">
//           {results.crop ? (
//             <>
//               <div className="result-value">{JSON.stringify(results.crop)}</div>
//               <div className="result-unit">Crop Recommendation</div>
//             </>
//           ) : (
//             <>
//               <div className="result-value">--</div>
//               <div className="result-unit">Enter data and get recommendation</div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   const renderFutureCard = () => (
//     <div className="internal-card-content">
//       <div className="future-placeholder">
//         <FaPlus className="placeholder-icon" />
//         <h4>Future Expansion</h4>
//         <p>Additional crop planning features will be added here</p>
//         <div className="placeholder-features">
//           <div className="feature-item">• Pest Management</div>
//           <div className="feature-item">• Irrigation Planning</div>
//           <div className="feature-item">• Market Analysis</div>
//           <div className="feature-item">• Cost Optimization</div>
//         </div>
//       </div>
//     </div>
//   );

//   const renderActiveCard = () => {
//     switch (activeCard) {
//       case 'yield':
//         return renderYieldCard();
//       case 'fertilizer':
//         return renderFertilizerCard();
//       case 'crop':
//         return renderCropCard();
//       case 'future':
//         return renderFutureCard();
//       default:
//         return renderYieldCard();
//     }
//   };

//   return (
//     <motion.div
//       className="dashboard-card crop-planner-card"
//       whileHover={{ y: -5 }}
//       transition={{ duration: 0.2 }}
//     >
//       <div className="card-header">
//         <div className="card-title">
//           <FaCalendarAlt className="card-icon" />
//           <h3>Crop Planner</h3>
//         </div>
//       </div>

//       <div className="card-content">
//         {/* Internal Cards Navigation */}
//         <div className="internal-cards-nav">
//           {internalCards.map((card) => (
//             <motion.button
//               key={card.id}
//               className={`internal-card-nav ${activeCard === card.id ? 'active' : ''}`}
//               onClick={() => setActiveCard(card.id)}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               style={{ '--card-color': card.color }}
//             >
//               <div className="nav-icon">{card.icon}</div>
//               <span>{card.title}</span>
//             </motion.button>
//           ))}
//         </div>

//         {/* Active Card Content */}
//         <div className="internal-card-container">
//           {renderActiveCard()}
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default CropPlannerCard;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaSeedling, FaThermometerHalf, FaTint, FaLeaf, FaCalculator, FaFlask, FaChartLine, FaPlus, FaSpinner } from 'react-icons/fa';
import './DashboardCard.css';

// Define the mapping of states to districts outside the component
const districtsByState = {
  'Karnataka': ['BAGALKOT', 'BANGALORE', 'MYSORE'],
  'Maharashtra': ['PUNE', 'NASHIK', 'AURANGABAD'],
  'Punjab': ['LUDHIANA', 'AMRITSAR', 'JALANDHAR'],
  'Haryana': ['GURUGRAM', 'FARIDABAD', 'HISAR'],
  'Uttar Pradesh': ['LUCKNOW', 'KANPUR', 'VARANASI'],
  'Tamil Nadu': ['CHENNAI', 'COIMBATORE', 'MADURAI'],
  'West Bengal': ['KOLKATA', 'DARJEELING', 'HOWRAH']
};

const CropPlannerCard = () => {
  const [activeCard, setActiveCard] = useState('yield');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState({});

  // API Base URL - Update this to match your backend
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  // Yield Prediction State
  const [yieldData, setYieldData] = useState({
    Jstate: '',
    Jdistrict: '',
    Jseason: '',
    Jcrops: '',
    Jarea: ''
  });

  // Fertilizer Recommendation State
  const [fertilizerData, setFertilizerData] = useState({
    jsonn: '',
    jsonp: '',
    jsonk: '',
    jsont: '',
    jsonh: '',
    jsonsm: '',
    jsonsoil: '',
    jsoncrop: ''
  });

  // Crop Recommendation State
  const [cropData, setCropData] = useState({
    n_params: '',
    p_params: '',
    k_params: '',
    t_params: '',
    h_params: '',
    ph_params: '',
    r_params: ''
  });

  // Updated handler for state/district constraint
  const handleYieldChange = (e) => {
    const { name, value } = e.target;
    setYieldData(prevData => {
      if (name === 'Jstate') {
        return {
          ...prevData,
          Jstate: value,
          Jdistrict: '' // Reset the district when the state changes
        };
      }
      return {
        ...prevData,
        [name]: value
      };
    });
  };

  const handleFertilizerChange = (e) => {
    setFertilizerData({
      ...fertilizerData,
      [e.target.name]: e.target.value
    });
  };

  const handleCropChange = (e) => {
    setCropData({
      ...cropData,
      [e.target.name]: e.target.value
    });
  };

  // API CALL FUNCTIONS
  const calculateYield = async () => {
    if (!yieldData.Jstate || !yieldData.Jdistrict || !yieldData.Jseason || !yieldData.Jcrops || !yieldData.Jarea) {
      alert('Please fill all fields for yield prediction');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/crop-planner`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(yieldData)
      });

      const data = await response.json();

      if (data.success) {
        setResults(prev => ({
          ...prev,
          yield: data.data
        }));
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      console.error('Error calculating yield:', error);
      alert('Failed to calculate yield. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getFertilizerRecommendation = async () => {
    if (!fertilizerData.jsonn || !fertilizerData.jsonp || !fertilizerData.jsonk ||
      !fertilizerData.jsont || !fertilizerData.jsonh || !fertilizerData.jsonsm ||
      !fertilizerData.jsonsoil || !fertilizerData.jsoncrop) {
      alert('Please fill all fields for fertilizer recommendation');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/fertilizer-recommendation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fertilizerData)
      });

      const data = await response.json();

      if (data.success) {
        setResults(prev => ({
          ...prev,
          fertilizer: data.data
        }));
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      console.error('Error getting fertilizer recommendation:', error);
      alert('Failed to get fertilizer recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getCropRecommendation = async () => {
    if (!cropData.n_params || !cropData.p_params || !cropData.k_params ||
      !cropData.t_params || !cropData.h_params || !cropData.ph_params ||
      !cropData.r_params) {
      alert('Please fill all fields for crop recommendation');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/crop-recommendation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cropData)
      });

      const data = await response.json();

      if (data.success) {
        setResults(prev => ({
          ...prev,
          crop: data.data
        }));
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      console.error('Error getting crop recommendation:', error);
      alert('Failed to get crop recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const internalCards = [
    {
      id: 'yield',
      title: 'Yield Prediction',
      icon: <FaCalculator />,
      color: 'var(--primary-green)'
    },
    {
      id: 'fertilizer',
      title: 'Fertilizer Recommendation',
      icon: <FaFlask />,
      color: 'var(--accent-blue)'
    },
    {
      id: 'crop',
      title: 'Crop Recommendation',
      icon: <FaChartLine />,
      color: 'var(--accent-yellow)'
    },
    {
      id: 'future',
      title: 'Future Expansion',
      icon: <FaPlus />,
      color: 'var(--accent-purple)'
    }
  ];

  const renderYieldCard = () => (
    <div className="internal-card-content">
      <div className="form-section">
        <h4>Input Parameters</h4>
        <div className="form-grid">
          <div className="form-group">
            <label>State</label>
            <select name="Jstate" value={yieldData.Jstate} onChange={handleYieldChange}>
              <option value="">Select State</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Punjab">Punjab</option>
              <option value="Haryana">Haryana</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="West Bengal">West Bengal</option>
            </select>
          </div>
          <div className="form-group">
            <label>District</label>
            <select name="Jdistrict" value={yieldData.Jdistrict} onChange={handleYieldChange}>
              <option value="">Select District</option>
              {yieldData.Jstate && districtsByState[yieldData.Jstate] ? (
                districtsByState[yieldData.Jstate].map(district => (
                  <option key={district} value={district}>{district}</option>
                ))
              ) : null}
            </select>
          </div>
          <div className="form-group">
            <label>Season</label>
            <select name="Jseason" value={yieldData.Jseason} onChange={handleYieldChange}>
              <option value="">Select Season</option>
              <option value="Kharif">Kharif</option>
              <option value="Rabi">Rabi</option>
              <option value="Zaid">Zaid</option>
              <option value="Whole Year">Whole Year</option>
            </select>
          </div>
          <div className="form-group">
            <label>Crop</label>
            <select name="Jcrops" value={yieldData.Jcrops} onChange={handleYieldChange}>
              <option value="">Select Crop</option>
              <option value="Rice">Rice</option>
              <option value="Wheat">Wheat</option>
              <option value="Maize">Maize</option>
              <option value="Cotton">Cotton</option>
              <option value="Sugarcane">Sugarcane</option>
              <option value="Jowar">Jowar</option>
              <option value="Bajra">Bajra</option>
            </select>
          </div>
          <div className="form-group">
            <label>Area (Hectares)</label>
            <input
              type="number"
              name="Jarea"
              value={yieldData.Jarea}
              onChange={handleYieldChange}
              placeholder="Enter area"
              min="0"
              step="0.1"
            />
          </div>
        </div>
        <button
          className="predict-button"
          onClick={calculateYield}
          disabled={loading}
        >
          {loading ? <FaSpinner className="spinner" /> : 'Predict Yield'}
        </button>
      </div>

      <div className="result-section">
        <h4>Production Prediction</h4>
        <div className="result-display">
          {results.yield ? (
            <>
              <div className="result-value">
                {results.yield.predicted_production}
              </div>
              <div className="result-message-text">
                {results.yield.message}
              </div>
              <div className="result-unit">
                Prediction Result
              </div>
            </>
          ) : (
            <>
              <div className="result-value">--</div>
              <div className="result-unit">Enter data and click predict</div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const renderFertilizerCard = () => (
    <div className="internal-card-content">
      <div className="form-section">
        <h4>Soil & Environmental Parameters</h4>
        <div className="form-grid">
          <div className="form-group">
            <label>Nitrogen (N)</label>
            <input
              type="number"
              name="jsonn"
              value={fertilizerData.jsonn}
              onChange={handleFertilizerChange}
              placeholder="kg/ha"
              min="0"
            />
          </div>
          <div className="form-group">
            <label>Phosphorous (P)</label>
            <input
              type="number"
              name="jsonp"
              value={fertilizerData.jsonp}
              onChange={handleFertilizerChange}
              placeholder="kg/ha"
              min="0"
            />
          </div>
          <div className="form-group">
            <label>Potassium (K)</label>
            <input
              type="number"
              name="jsonk"
              value={fertilizerData.jsonk}
              onChange={handleFertilizerChange}
              placeholder="kg/ha"
              min="0"
            />
          </div>
          <div className="form-group">
            <label>Temperature (°C)</label>
            <input
              type="number"
              name="jsont"
              value={fertilizerData.jsont}
              onChange={handleFertilizerChange}
              placeholder="°C"
            />
          </div>
          <div className="form-group">
            <label>Humidity (%)</label>
            <input
              type="number"
              name="jsonh"
              value={fertilizerData.jsonh}
              onChange={handleFertilizerChange}
              placeholder="%"
              min="0"
              max="100"
            />
          </div>
          <div className="form-group">
            <label>Moisture (%)</label>
            <input
              type="number"
              name="jsonsm"
              value={fertilizerData.jsonsm}
              onChange={handleFertilizerChange}
              placeholder="%"
              min="0"
              max="100"
            />
          </div>
          <div className="form-group">
            <label>Soil Type</label>
            <select name="jsonsoil" value={fertilizerData.jsonsoil} onChange={handleFertilizerChange}>
              <option value="">Select Soil Type</option>
              <option value="Sandy">Sandy</option>
              <option value="Loamy">Loamy</option>
              <option value="Clay">Clay</option>
              <option value="Red">Red</option>
              <option value="Black">Black</option>
            </select>
          </div>
          <div className="form-group">
            <label>Crop Type</label>
            <select name="jsoncrop" value={fertilizerData.jsoncrop} onChange={handleFertilizerChange}>
              <option value="">Select Crop</option>
              <option value="Maize">Maize</option>
              <option value="Rice">Rice</option>
              <option value="Wheat">Wheat</option>
              <option value="Cotton">Cotton</option>
              <option value="Sugarcane">Sugarcane</option>
              <option value="Paddy">Paddy</option>
            </select>
          </div>
        </div>
        <button
          className="predict-button"
          onClick={getFertilizerRecommendation}
          disabled={loading}
        >
          {loading ? <FaSpinner className="spinner" /> : 'Get Recommendation'}
        </button>
      </div>

      <div className="result-section">
        <h4>Recommended Fertilizer</h4>
        <div className="result-display">
          {results.fertilizer ? (
            <>
              <div className="result-value">
                {results.fertilizer.recommended_fertilizer}
              </div>
              <div className="result-unit">
                Fertilizer Recommendation
              </div>
              <div className="result-message-text">
                {results.fertilizer.message}
              </div>
            </>
          ) : (
            <>
              <div className="result-value">--</div>
              <div className="result-unit">Enter data and get recommendation</div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const renderCropCard = () => (
    <div className="internal-card-content">
      <div className="form-section">
        <h4>Environmental Parameters</h4>
        <div className="form-grid">
          <div className="form-group">
            <label>Nitrogen (N)</label>
            <input
              type="number"
              name="n_params"
              value={cropData.n_params}
              onChange={handleCropChange}
              placeholder="kg/ha"
              min="0"
            />
          </div>
          <div className="form-group">
            <label>Phosphorous (P)</label>
            <input
              type="number"
              name="p_params"
              value={cropData.p_params}
              onChange={handleCropChange}
              placeholder="kg/ha"
              min="0"
            />
          </div>
          <div className="form-group">
            <label>Potassium (K)</label>
            <input
              type="number"
              name="k_params"
              value={cropData.k_params}
              onChange={handleCropChange}
              placeholder="kg/ha"
              min="0"
            />
          </div>
          <div className="form-group">
            <label>Temperature (°C)</label>
            <input
              type="number"
              name="t_params"
              value={cropData.t_params}
              onChange={handleCropChange}
              placeholder="°C"
            />
          </div>
          <div className="form-group">
            <label>Humidity (%)</label>
            <input
              type="number"
              name="h_params"
              value={cropData.h_params}
              onChange={handleCropChange}
              placeholder="%"
              min="0"
              max="100"
            />
          </div>
          <div className="form-group">
            <label>pH Level</label>
            <input
              type="number"
              name="ph_params"
              value={cropData.ph_params}
              onChange={handleCropChange}
              placeholder="pH"
              step="0.1"
              min="0"
              max="14"
            />
          </div>
          <div className="form-group">
            <label>Rainfall (mm)</label>
            <input
              type="number"
              name="r_params"
              value={cropData.r_params}
              onChange={handleCropChange}
              placeholder="mm"
              min="0"
            />
          </div>
        </div>
        <button
          className="predict-button"
          onClick={getCropRecommendation}
          disabled={loading}
        >
          {loading ? <FaSpinner className="spinner" /> : 'Get Recommendation'}
        </button>
      </div>

      <div className="result-section">
        <h4>Recommended Crops</h4>
        <div className="result-display">
          {results.crop ? (
            <>
              <div className="result-value">
                {results.crop.recommended_crop}
              </div>
              <div className="result-unit">
                Crop Recommendation
              </div>
              <div className="result-message-text">
                {results.crop.message}
              </div>
            </>
          ) : (
            <>
              <div className="result-value">--</div>
              <div className="result-unit">Enter data and get recommendation</div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const renderFutureCard = () => (
    <div className="internal-card-content">
      <div className="future-placeholder">
        <FaPlus className="placeholder-icon" />
        <h4>Future Expansion</h4>
        <p>Additional crop planning features will be added here</p>
        <div className="placeholder-features">
          <div className="feature-item">• Pest Management</div>
          <div className="feature-item">• Irrigation Planning</div>
          <div className="feature-item">• Market Analysis</div>
          <div className="feature-item">• Cost Optimization</div>
        </div>
      </div>
    </div>
  );

  const renderActiveCard = () => {
    switch (activeCard) {
      case 'yield':
        return renderYieldCard();
      case 'fertilizer':
        return renderFertilizerCard();
      case 'crop':
        return renderCropCard();
      case 'future':
        return renderFutureCard();
      default:
        return renderYieldCard();
    }
  };

  return (
    <motion.div
      className="dashboard-card crop-planner-card"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <div className="card-header">
        <div className="card-title">
          <FaCalendarAlt className="card-icon" />
          <h3>Crop Planner</h3>
        </div>
      </div>

      <div className="card-content">
        {/* Internal Cards Navigation */}
        <div className="internal-cards-nav">
          {internalCards.map((card) => (
            <motion.button
              key={card.id}
              className={`internal-card-nav ${activeCard === card.id ? 'active' : ''}`}
              onClick={() => setActiveCard(card.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ '--card-color': card.color }}
            >
              <div className="nav-icon">{card.icon}</div>
              <span>{card.title}</span>
            </motion.button>
          ))}
        </div>

        {/* Active Card Content */}
        <div className="internal-card-container">
          {renderActiveCard()}
        </div>
      </div>
    </motion.div>
  );
};

export default CropPlannerCard;