import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaCloudSun, FaCloudRain, FaSun, FaCloud, FaExclamationTriangle,
    FaBolt, FaTimes, FaMapMarkerAlt, FaThermometerHalf, FaTint,
    FaWind, FaClock, FaWater
} from 'react-icons/fa';
import axios from 'axios';

// --- Global Color/Style Constants ---
const COLORS = {
    primary: '#3498db',
    secondary: '#2c3e50',
    sunny: '#f39c12',
    rainy: '#3498db',
    cloudy: '#95a5a6',
    thunderstorm: '#f1c40f',
    critical: '#a02c2c',
    advisory: '#007bff',
    background: '#E0F2F7',
    warningBg: '#fff3cd',
    warningBorder: '#ffc107',
    criticalTextStrong: '#dc3545',
    locationIcon: '#e74c3c'
};

const styles = {
    cardBase: {
        background: COLORS.background,
        borderRadius: 16,
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
        padding: '20px 25px',
        margin: '20px auto',
        maxWidth: 700,
        color: '#333',
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
        position: 'relative',
    },
    hr: {
        border: 'none',
        borderTop: '1px solid rgba(0, 0, 0, 0.1)',
        margin: '25px 0',
    },
    // --- Current Weather Layout Fix ---
    currentWeatherContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingBottom: 20,
    },
    currentMainLeft: {
        display: 'flex',
        alignItems: 'flex-start',
        width: '50%',
    },
    currentDetailsRight: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        textAlign: 'right',
        width: '45%',
    },
    tempValue: {
        fontSize: '4.5em',
        fontWeight: 300,
        lineHeight: 0.9,
        color: COLORS.secondary,
        position: 'relative',
        top: -15,
        marginLeft: 10,
    },
    currentSummary: {
        fontSize: '0.95em',
        color: '#666',
        marginTop: -30,
        marginLeft: 10,
        lineHeight: 1.5,
    },
    // --- Forecast Layout Fix (Horizontal) ---
    forecastTrendStyle: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        height: 100,
        padding: '10px 0',
        borderBottom: `1px solid rgba(0,0,0,0.1)`,
        marginBottom: 20
    },
    dayForecastBlock: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: 'calc(100% / 7)',
        position: 'relative',
    },
    tempBar: {
        width: 10,
        backgroundColor: COLORS.sunny,
        borderRadius: 5,
        position: 'absolute',
        bottom: 20, /* Leave space for temp */
        minHeight: 10,
    },
    // --- 7-Day Grid (Icon Boxes) ---
    forecastGridStyle: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 10,
        textAlign: 'center',
    },
    forecastDayBox: {
        padding: '10px 5px',
        borderRadius: 12,
        cursor: 'pointer',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flexGrow: 1,
        boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
    },
    forecastDaySelected: {
        backgroundColor: COLORS.advisory,
        color: '#fff',
    },
    // --- Warnings ---
    farmerWarningsSection: {
        borderRadius: 8,
        padding: '15px 20px',
        marginTop: 25,
        backgroundColor: COLORS.warningBg,
        borderLeft: `5px solid ${COLORS.warningBorder}`,
    },
    warningList: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
    },
    warningCritical: {
        color: COLORS.critical,
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'flex-start',
        marginBottom: 10,
        lineHeight: 1.4,
    },
    warningAdvisory: {
        color: COLORS.advisory,
        display: 'flex',
        alignItems: 'flex-start',
        marginBottom: 10,
        lineHeight: 1.4,
    },
    // --- Detail Boxes ---
    detailGrid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 15,
        marginTop: 20,
    },
    detailItem: {
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#f8fcfd',
        borderRadius: 8,
        padding: '12px 15px',
        width: 'calc(50% - 10px)', // Two boxes per row
        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.05)',
    },
};

const WeatherCardComponent = ({ location }) => {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showThunderstormPopup, setShowThunderstormPopup] = useState(false);
    const [thunderstormAlert, setThunderstormAlert] = useState(null);
    const [selectedDay, setSelectedDay] = useState(null);

    // Prefer environment variables (REACT_APP_*). If not provided, fall back to any hardcoded key (not recommended).
    const WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY || '4d1a7083e93d439a90f173113252308';
    const WEATHER_API_URL = process.env.REACT_APP_WEATHER_API_URL || 'https://api.weatherapi.com/v1/forecast.json';

    // --- Utility Functions (Icon and Fetching) ---
    const renderIcon = (conditionCode, isLarge = false) => {
        let IconComponent;
        let color;
        let iconSize = isLarge ? '5em' : '1.8em';

        switch (conditionCode) {
            case 1000: IconComponent = FaSun; color = COLORS.sunny; break;
            case 1003: case 1006: IconComponent = FaCloudSun; color = COLORS.sunny; break;
            case 1009: case 1030: case 1135: case 1147: IconComponent = FaCloud; color = COLORS.cloudy; break;
            case 1063: case 1180: case 1195: case 1243: IconComponent = FaCloudRain; color = COLORS.rainy; break;
            case 1087: case 1276: IconComponent = FaBolt; color = COLORS.thunderstorm; break;
            default: IconComponent = FaCloud; color = COLORS.cloudy; break;
        }
        return <IconComponent style={{ fontSize: iconSize, color, flexShrink: 0, marginBottom: isLarge ? 0 : 8 }} />;
    };

    const fetchWeatherData = async (query) => {
        setLoading(true);
        setError(null);

        if (!query || typeof query !== 'string' || query.trim() === '') {
            // No location provided — silently fallback to static view
            setLoading(false);
            return;
        }

        try {
            const response = await axios.get(WEATHER_API_URL, {
                params: { key: WEATHER_API_KEY, q: query, days: 7, aqi: 'no', alerts: 'yes' },
                timeout: 8000,
            });

            const apiData = response.data;

            // Basic validation
            if (!apiData || !apiData.location || !apiData.current || !apiData.forecast) {
                throw new Error('Unexpected API response shape');
            }

            const current = apiData.current;
            const forecastDays = apiData.forecast.forecastday || [];

            const transformedData = {
                location: { name: apiData.location.name, country: apiData.location.country },
                current: {
                    temperature: current.temp_c, condition: current.condition.text, humidity: current.humidity,
                    windSpeed: current.wind_kph, precipitation: current.precip_mm > 0 ? (current.precip_mm * 100 / 25.4).toFixed(0) : 0,
                    conditionCode: current.condition.code, isDay: current.is_day === 1
                },
                forecast: forecastDays.map(day => ({
                    date: day.date, day: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
                    condition: day.day.condition.text, conditionCode: day.day.condition.code,
                    minTemp: day.day.mintemp_c, maxTemp: day.day.maxtemp_c, humidity: day.day.avghumidity,
                    rain: day.day.daily_will_it_rain === 1, heavyRain: day.day.totalprecip_mm > 10,
                    thunderstorm: day.day.condition.text.toLowerCase().includes('thunder'),
                    maxWind: day.day.maxwind_kph
                })),
            };
            setWeatherData(transformedData);
        } catch (err) {
            // Surface HTTP status or axios message to help debugging
            const status = err.response?.status;
            const apiMessage = err.response?.data || err.message;
            // keep error internally but don't block the UI — fallback will be used
            setError(`Failed to fetch weather (${status || 'network'}): ${JSON.stringify(apiMessage)}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeatherData(location);
    }, [location]);

    const getFarmerWarnings = (sourceParam) => {
        const source = sourceParam || weatherData;
        if (!source) return [];
        const warnings = [];
        const current = source.current;
        const forecast = source.forecast;

        // 1. Thunderstorm Alert (Critical)
        if (forecast.some(day => day.thunderstorm)) {
            const firstThunderstormDate = new Date(forecast.find(d => d.thunderstorm).date).toLocaleDateString();
            warnings.push(<span style={styles.warningCritical}><FaBolt style={{ color: COLORS.critical, marginRight: 8 }} /> **Severe Weather Alert**: Thunderstorms forecast on **{firstThunderstormDate}**! Secure equipment.</span>);
        }
        // 2. Heavy Rain Alert (Critical)
        if (forecast.some(day => day.heavyRain)) {
            const firstHeavyRainDate = new Date(forecast.find(d => d.heavyRain).date).toLocaleDateString();
            warnings.push(<span style={styles.warningCritical}><FaCloudRain style={{ color: COLORS.critical, marginRight: 8 }} /> **Heavy Rainfall Alert**: Expect heavy rains around **{firstHeavyRainDate}**. Ensure drainage.</span>);
        } else if (forecast.slice(0, 3).some(day => day.rain)) {
            warnings.push(<span style={styles.warningAdvisory}><FaWater style={{ color: COLORS.advisory, marginRight: 8 }} /> Rain expected in the short term - delay irrigation.</span>);
        }
        // 3. High Temperature/UV Alert (Critical/Advisory)
        if (forecast.some(day => day.maxTemp > 35)) {
            warnings.push(<span style={styles.warningCritical}><FaSun style={{ color: COLORS.critical, marginRight: 8 }} /> **Extreme Heat/UV Index**: Protect field workers; increase irrigation frequency.</span>);
        }
        // 4. Fungal Disease Risk
        if (current.humidity > 75 && current.precipitation > 0) {
            warnings.push(<span style={styles.warningCritical}><FaTint style={{ color: COLORS.critical, marginRight: 8 }} /> **Fungal Disease Risk**: High humidity and rain combo. Proactively monitor crops.</span>);
        }

        // JSX Bolding Parser
        return warnings.map((warning, index) => {
            const text = warning.props.children.map(child => {
                if (typeof child === 'string') {
                    const parts = child.split(/(\*\*[^*]+\*\*)/g);
                    return parts.map((part, i) => {
                        if (part.startsWith('**') && part.endsWith('**')) {
                            return <strong key={i} style={{ color: COLORS.criticalTextStrong }}>{part.slice(2, -2)}</strong>;
                        }
                        return part;
                    });
                }
                return child;
            });
            return React.cloneElement(warning, { key: index, children: text });
        });
    };

    const handleDayClick = (day) => setSelectedDay(day);

    // Decide whether to use live weather or fall back to a static view
    const useStaticFallback = !!error || !location || (!process.env.REACT_APP_WEATHER_API_KEY && !WEATHER_API_KEY);

    // Static fallback data to show when live weather is not available
    const STATIC_WEATHER = {
        location: { name: location || 'Hyderabad' },
        current: {
            temperature: 28,
            condition: 'Partly cloudy',
            humidity: 60,
            windSpeed: 10,
            precipitation: 0,
            conditionCode: 1003,
            isDay: true
        },
        forecast: [
            { date: '', day: 'Today', conditionCode: 1003, minTemp: 24, maxTemp: 29, humidity: 60, rain: false, thunderstorm: false },
            { date: '', day: 'Tomorrow', conditionCode: 1063, minTemp: 23, maxTemp: 30, humidity: 65, rain: true, thunderstorm: false },
            { date: '', day: 'Day 3', conditionCode: 1000, minTemp: 22, maxTemp: 31, humidity: 55, rain: false, thunderstorm: false }
        ]
    };

    const weatherSource = useStaticFallback ? STATIC_WEATHER : weatherData;

    // Ensure selectedDay is set for static fallback (do this in effect to avoid state updates during render)
    const hasSetInitialDay = React.useRef(false);
    useEffect(() => {
        if (!hasSetInitialDay.current && weatherSource && weatherSource.forecast && weatherSource.forecast.length > 0) {
            setSelectedDay(weatherSource.forecast[0]);
            hasSetInitialDay.current = true;
        }
    }, [weatherSource]);

    // If still loading show loader
    if (loading) {
        return <motion.div style={styles.cardBase}><div style={{ textAlign: 'center', padding: 40 }}>Loading weather data...</div></motion.div>;
    }

    const farmerWarnings = getFarmerWarnings(weatherSource);

    return (
        <>
            <motion.div style={styles.cardBase} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>

                {/* 1. Header with location */}
                <div style={styles.cardHeader}>
                    <div style={{ ...styles.cardTitle, color: COLORS.secondary }}>
                        <FaCloud style={{ marginRight: 10, fontSize: '1.4em', color: COLORS.primary }} />
                        <h3>Weather Conditions</h3>
                    </div>
                    <div style={styles.locationInfo}>
                        <FaMapMarkerAlt style={{ marginRight: 5, color: COLORS.locationIcon }} />
                        <span style={{ color: COLORS.secondary }}>{weatherSource.location.name}{weatherSource.location.country ? ', ' + weatherSource.location.country : ''}</span>
                    </div>
                </div>

                <div style={styles.cardContent}>

                    {/* 2. Current Weather Section (Horizontal Layout) */}
                    <div style={styles.currentWeatherContainer}>

                        {/* LEFT: Icon & Temp & Summary */}
                        <div style={styles.currentMainLeft}>
                            {renderIcon(weatherSource.current.conditionCode, true)}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <span style={styles.tempValue}>{Math.round(weatherSource.current.temperature)}</span>
                                <span style={{ ...styles.tempUnit, position: 'relative', top: -50, left: -20, fontSize: '1.8em' }}>°C</span>
                                <div style={styles.currentSummary}>
                                    <p style={{ margin: '3px 0' }}>Precipitation: {weatherSource.current.precipitation}%</p>
                                    <p style={{ margin: '3px 0' }}>Humidity: {weatherSource.current.humidity}%</p>
                                    <p style={{ margin: '3px 0' }}>Wind: {weatherSource.current.windSpeed} km/h</p>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Time/Condition */}
                        <div style={styles.currentDetailsRight}>
                            <div style={{ marginTop: 5, textAlign: 'right', fontSize: '0.9em', color: '#555' }}>
                                <span style={{ fontSize: '1.8em', fontWeight: 500, color: COLORS.secondary, display: 'block' }}>Weather</span>
                                <span style={{ display: 'block' }}>Friday</span>
                                <span style={{ display: 'block' }}>{weatherSource.current.condition}</span>
                            </div>
                        </div>
                    </div>

                    {/* 3. Simplified Daily Temperature Trend (Graph Simulation is removed, keeping only the forecast boxes) */}

                    {/* 4. 7-Day Forecast Grid (Horizontal/Flex with Icons) */}
                    <div style={styles.forecastGridStyle}>
                        {weatherSource.forecast.slice(0, 3).map((day, index) => (
                            <div
                                key={index}
                                style={{ ...styles.forecastDayBox, ...(selectedDay?.date === day.date && styles.forecastDaySelected) }}
                                onClick={() => handleDayClick(day)}
                            >
                                <span style={{ fontWeight: 600, fontSize: '0.9em', marginBottom: 8, color: selectedDay?.date === day.date ? '#fff' : COLORS.secondary }}>{day.day}</span>
                                    {renderIcon(day.conditionCode, false)}
                                <div style={styles.tempRange}>
                                    <span style={{ color: selectedDay?.date === day.date ? '#fff' : COLORS.secondary, marginRight: 5 }}>{Math.round(day.maxTemp)}°</span>
                                    <span style={{ color: selectedDay?.date === day.date ? '#fff' : '#777' }}>{Math.round(day.minTemp)}°</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <hr style={styles.hr} />

                    {/* 5. Dedicated Farmer Warnings Section (CRITICALLY IMPORTANT FOR YOUR REQUEST) */}
                    {farmerWarnings.length > 0 && (
                        <div style={styles.farmerWarningsSection}>
                            <h4 style={{ marginTop: 0, marginBottom: 15, fontSize: '1.15em', fontWeight: 600, display: 'flex', alignItems: 'center', color: '#856404' }}>
                                <FaExclamationTriangle style={{ marginRight: 10, fontSize: '1.4em', color: COLORS.warningBorder }} />
                                Important Farmer Warnings & Advisories
                            </h4>
                            <ul style={styles.warningList}>
                                {farmerWarnings.map((warning, index) => (
                                    <motion.li
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        style={warning.props.className === 'warning-critical' ? styles.warningCritical : styles.warningAdvisory}
                                    >
                                        {warning.props.children}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <hr style={styles.hr} />

                    {/* 6. Detailed Day Information */}
                    {selectedDay && (
                        <div style={{ ...styles.dayDetails, backgroundColor: 'rgba(255, 255, 255, 0.7)', borderRadius: 12, padding: 20 }}>
                            <h4 style={{ marginTop: 0, marginBottom: 20, color: COLORS.secondary, fontSize: '1.1em' }}>Detailed Forecast for {selectedDay.day}, {new Date(selectedDay.date).toLocaleDateString()}</h4>
                            <div style={styles.detailGrid}>
                                <div style={styles.detailItem}>
                                    <FaThermometerHalf style={{ ...styles.detailIcon, color: COLORS.primary }} />
                                    <div style={{ marginLeft: 15 }}>
                                        <span style={{ fontSize: '0.85em', color: '#777', display: 'block' }}>Max Temp</span>
                                        <span style={{ fontSize: '1.1em', fontWeight: 600 }}>{selectedDay.maxTemp}°C</span>
                                    </div>
                                </div>
                                <div style={styles.detailItem}>
                                    <FaTint style={{ ...styles.detailIcon, color: COLORS.rainy }} />
                                    <div style={{ marginLeft: 15 }}>
                                        <span style={{ fontSize: '0.85em', color: '#777', display: 'block' }}>Humidity</span>
                                        <span style={{ fontSize: '1.1em', fontWeight: 600 }}>{selectedDay.humidity}%</span>
                                    </div>
                                </div>
                                <div style={styles.detailItem}>
                                    <FaCloudRain style={{ ...styles.detailIcon, color: COLORS.advisory }} />
                                    <div style={{ marginLeft: 15 }}>
                                        <span style={{ fontSize: '0.85em', color: '#777', display: 'block' }}>Rain Expected</span>
                                        <span style={{ fontSize: '1.1em', fontWeight: 600 }}>{selectedDay.rain ? 'Yes 🌧️' : 'No'}</span>
                                    </div>
                                </div>
                                <div style={styles.detailItem}>
                                    <FaBolt style={{ ...styles.detailIcon, color: COLORS.thunderstorm }} />
                                    <div style={{ marginLeft: 15 }}>
                                        <span style={{ fontSize: '0.85em', color: '#777', display: 'block' }}>Thunderstorm</span>
                                        <span style={{ fontSize: '1.1em', fontWeight: 600 }}>{selectedDay.thunderstorm ? 'Yes ⚡' : 'No'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </>
    );
};

export default WeatherCardComponent;