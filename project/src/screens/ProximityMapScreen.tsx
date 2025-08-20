import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PARLIAMENT_MEMBERS } from '../data/parliamentMembers';
import { AUSTRALIAN_JUDGES } from '../data/judges';
import { INFORMATION_CATEGORIES } from '../constants/informationCategories';
import { MemberDetails, JudgeDetails } from '../types';
import { Colors } from '../constants/colors';
import { config } from '../config/environment';

interface LocationData {
  id: string;
  name: string;
  type: 'member' | 'judge';
  category: string;
  address: string;
  lat: number;
  lng: number;
  party?: string;
  court?: string;
}

interface GPSStatus {
  permission: 'pending' | 'granted' | 'denied' | 'unavailable';
  accuracy: number | null;
  timestamp: number | null;
  error: string | null;
}

declare global {
  interface Window {
    google: any;
    initGoogleMaps?: () => void;
  }
}

// Global flag to prevent multiple Google Maps script loads
let googleMapsScriptLoaded = false;

export const ProximityMapScreen: React.FC = () => {
  const navigate = useNavigate();
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsStatus, setGpsStatus] = useState<GPSStatus>({
    permission: 'pending',
    accuracy: null,
    timestamp: null,
    error: null
  });
  const [nearbyLocations, setNearbyLocations] = useState<LocationData[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [mapsLoaded, setMapsLoaded] = useState(false);
  const [userMarker, setUserMarker] = useState<any>(null);
  const [activityMarkers, setActivityMarkers] = useState<any[]>([]);
  const [showSocialPersonalLocations, setShowSocialPersonalLocations] = useState(true);

  // Australia bounds for validation
  const AUSTRALIA_BOUNDS = {
    north: -10.0,
    south: -44.0,
    east: 154.0,
    west: 113.0
  };

  // Define which categories are considered "social/personal"
  const socialPersonalCategories = [
    'Schools, Clubs, Organisations Attended',
    'Local Hangouts',
    'Holiday Favourites'
  ];

  const addDebugLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logMessage = `[${timestamp}] ${message}`;
    console.log('GPS Debug:', logMessage);
  };

  // Initialize Google Maps
  useEffect(() => {
    addDebugLog('Initializing Google Maps integration...');
    
    // Check global flag first to prevent multiple loads
    if (googleMapsScriptLoaded) {
      addDebugLog('Google Maps script already loaded (global flag)');
      if (window.google && window.google.maps) {
        setMapsLoaded(true);
      }
      return;
    }
    
    // Check if Google Maps is already loaded
    if (window.google && window.google.maps) {
      addDebugLog('Google Maps already loaded');
      setMapsLoaded(true);
      googleMapsScriptLoaded = true;
      return;
    }

    // Check if script is already being loaded
    const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
    if (existingScript) {
      addDebugLog('Google Maps script already exists, waiting for load...');
      googleMapsScriptLoaded = true;
      return;
    }

    // Load Google Maps script
    const script = document.createElement('script');
    const callbackName = `initGoogleMaps_${Date.now()}`;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${config.googleMapsApiKey}&libraries=places&callback=${callbackName}`;
    script.async = true;
    script.defer = true;

    (window as any)[callbackName] = () => {
      addDebugLog('Google Maps API loaded successfully');
      setMapsLoaded(true);
      googleMapsScriptLoaded = true;
      delete (window as any)[callbackName];
    };

    script.onerror = () => {
      addDebugLog('ERROR: Failed to load Google Maps API');
      googleMapsScriptLoaded = false; // Reset flag on error
      setGpsStatus(prev => ({
        ...prev,
        error: 'Failed to load Google Maps. Please check your internet connection.'
      }));
    };

    document.head.appendChild(script);
  }, []);

  // Initialize map when Google Maps is loaded
  useEffect(() => {
    if (mapsLoaded && mapRef.current && !map) {
      initializeMap();
    }
  }, [mapsLoaded, map]);

  const initializeMap = () => {
    if (!mapRef.current || !window.google) {
      addDebugLog('ERROR: Map container or Google Maps not available');
      return;
    }

    addDebugLog('Creating Google Maps instance...');

    // Center on Australia
    const australiaCenter = { lat: -25.2744, lng: 133.7751 };
    
    const mapInstance = new window.google.maps.Map(mapRef.current, {
      zoom: 5,
      center: australiaCenter,
      mapTypeId: 'roadmap',
      mapTypeControl: true,
      streetViewControl: false,
      fullscreenControl: true,
      zoomControl: true,
      styles: [
        {
          featureType: 'administrative.country',
          elementType: 'geometry.stroke',
          stylers: [{ color: '#00CED1' }, { weight: 2 }]
        }
      ]
    });

    setMap(mapInstance);
    addDebugLog('Google Maps initialized successfully');
  };

  // Start GPS location request when map is ready
  useEffect(() => {
    if (map && !userLocation) {
      requestLocationPermission();
    }
  }, [map, userLocation, showSocialPersonalLocations]);

  // Get real location data from actual member/judge information
  const getLocationData = (): LocationData[] => {
    const locations: LocationData[] = [];
    
    addDebugLog('Scanning for admin-added addresses...');
    
    // Check parliament members for actual address data
    PARLIAMENT_MEMBERS.forEach(member => {
      // In real app, this would fetch actual member details from API
      // For now, return empty since no admin has added addresses yet
      const memberDetails: MemberDetails = {
        homeAddress: undefined,
        investmentProperties: [],
        businessVentures: [],
        localHangouts: [],
        holidaySpots: [],
        familyNames: [],
        familyAddresses: [],
        schoolAddresses: [],
        businessAddresses: [],
        futureVentures: [],
        other: [],
      };
      
      // Only add locations if admin has actually entered address data
      INFORMATION_CATEGORIES.forEach(category => {
        const data = memberDetails[category.key];
        if (data) {
          if (Array.isArray(data) && data.length > 0) {
            data.forEach((address) => {
              // In real app, would geocode address to lat/lng using Google Maps Geocoding API
              addDebugLog(`Found ${category.title} address for ${member.name}: ${address}`);
              // TODO: Implement geocoding when admin adds real addresses
            });
          } else if (typeof data === 'string' && data.trim()) {
            // In real app, would geocode address to lat/lng
            addDebugLog(`Found ${category.title} address for ${member.name}: ${data}`);
            // TODO: Implement geocoding when admin adds real addresses
          }
        }
      });
    });
    
    // Check judges for actual address data
    AUSTRALIAN_JUDGES.forEach(judge => {
      // In real app, this would fetch actual judge details from API
      const judgeDetails: JudgeDetails = {
        homeAddress: undefined,
        investmentProperties: [],
        businessVentures: [],
        localHangouts: [],
        holidaySpots: [],
        familyNames: [],
        familyAddresses: [],
        schoolAddresses: [],
        businessAddresses: [],
        futureVentures: [],
        other: [],
      };
      
      // Only add locations if admin has actually entered address data
      INFORMATION_CATEGORIES.forEach(category => {
        const data = judgeDetails[category.key];
        if (data) {
          if (Array.isArray(data) && data.length > 0) {
            data.forEach((address) => {
              addDebugLog(`Found ${category.title} address for ${judge.name}: ${address}`);
              // TODO: Implement geocoding when admin adds real addresses
            });
          } else if (typeof data === 'string' && data.trim()) {
            addDebugLog(`Found ${category.title} address for ${judge.name}: ${data}`);
            // TODO: Implement geocoding when admin adds real addresses
          }
        }
      });
    });
    
    addDebugLog(`Total locations found: ${locations.length}`);
    return locations; // Empty array until admin adds addresses
  };

  const validateLocationInAustralia = (lat: number, lng: number): boolean => {
    const inBounds = lat >= AUSTRALIA_BOUNDS.south && 
                    lat <= AUSTRALIA_BOUNDS.north && 
                    lng >= AUSTRALIA_BOUNDS.west && 
                    lng <= AUSTRALIA_BOUNDS.east;
    
    if (!inBounds) {
      addDebugLog(`Location outside Australia bounds: ${lat}, ${lng}`);
    }
    
    return inBounds;
  };

  const requestLocationPermission = () => {
    if (!map) {
      addDebugLog('ERROR: Map not initialized for location request');
      return;
    }

    addDebugLog('Checking geolocation support...');
    
    if (!navigator.geolocation) {
      const error = 'Geolocation not supported by this browser';
      addDebugLog(`ERROR: ${error}`);
      setGpsStatus({
        permission: 'unavailable',
        accuracy: null,
        timestamp: null,
        error
      });
      return;
    }

    addDebugLog('Requesting high-accuracy location...');
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const timestamp = position.timestamp;
        
        addDebugLog(`Location received: ${latitude}, ${longitude} (accuracy: ${accuracy}m)`);
        
        if (!validateLocationInAustralia(latitude, longitude)) {
          const error = 'Location appears to be outside Australia';
          addDebugLog(`WARNING: ${error}`);
          setGpsStatus({
            permission: 'granted',
            accuracy,
            timestamp,
            error
          });
        } else {
          addDebugLog('Location validated - within Australia bounds');
          setGpsStatus({
            permission: 'granted',
            accuracy,
            timestamp,
            error: null
          });
        }

        const location = { lat: latitude, lng: longitude };
        setUserLocation(location);
        
        // Add user marker to map
        addUserMarkerToMap(location, accuracy);
        
        // Center map on user location
        map.setCenter(location);
        map.setZoom(12);
        
        findNearbyLocations(location);
      },
      (error) => {
        let errorMessage = 'Unknown location error';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out';
            break;
        }
        
        addDebugLog(`ERROR: ${errorMessage} (Code: ${error.code})`);
        
        setGpsStatus({
          permission: 'denied',
          accuracy: null,
          timestamp: null,
          error: errorMessage
        });
        
        // Show real locations even without user location
        setNearbyLocations(getLocationData());
      },
      {
        enableHighAccuracy: true,
        timeout: 15000, // 15 seconds
        maximumAge: 300000 // 5 minutes
      }
    );
  };

  const addUserMarkerToMap = (location: { lat: number; lng: number }, accuracy: number) => {
    if (!window.google || !map) {
      addDebugLog('ERROR: Google Maps or map instance not available for user marker');
      return;
    }

    addDebugLog(`Adding user marker at: ${location.lat}, ${location.lng}`);

    // Remove existing user marker
    if (userMarker) {
      userMarker.setMap(null);
    }

    // Create user location marker
    const marker = new window.google.maps.Marker({
      position: location,
      map: map,
      title: 'Your Location',
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: '#00CED1',
        fillOpacity: 1,
        strokeColor: '#FFFFFF',
        strokeWeight: 3
      },
      zIndex: 1000
    });

    // Add accuracy circle
    const accuracyCircle = new window.google.maps.Circle({
      strokeColor: '#00CED1',
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: '#00CED1',
      fillOpacity: 0.15,
      map: map,
      center: location,
      radius: accuracy
    });

    // Info window for user location
    const infoWindow = new window.google.maps.InfoWindow({
      content: `
        <div style="padding: 8px;">
          <strong>Your Location</strong><br>
          <small>Accuracy: ±${Math.round(accuracy)}m</small>
        </div>
      `
    });

    marker.addListener('click', () => {
      infoWindow.open(map, marker);
    });

    setUserMarker(marker);
    addDebugLog('User marker added successfully');
  };

  const findNearbyLocations = (userLoc: { lat: number; lng: number }) => {
    if (!map) {
      addDebugLog('ERROR: Map not available for finding nearby locations');
      return;
    }

    addDebugLog(`Finding locations near: ${userLoc.lat}, ${userLoc.lng}`);
    
    const allLocations = getLocationData();
    
    if (allLocations.length === 0) {
      addDebugLog('No parliament activities found - admin has not added addresses yet');
      setNearbyLocations([]);
      return;
    }
    
    // Calculate distances and find nearby locations
    const locationsWithDistance = allLocations.map(location => ({
      ...location,
      distance: calculateDistance(userLoc.lat, userLoc.lng, location.lat, location.lng)
    }));

    // Sort by distance and take closest ones
    const nearby = locationsWithDistance
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 10);

    addDebugLog(`Found ${nearby.length} nearby activities`);
    setNearbyLocations(nearby);
    
    // Add activity markers to map
    addActivityMarkersToMap(nearby);
  };

  const addActivityMarkersToMap = (locations: any[]) => {
    if (!map || !window.google) {
      addDebugLog('ERROR: Map or Google Maps not available for activity markers');
      return;
    }

    // Clear existing activity markers
    activityMarkers.forEach(marker => marker.setMap(null));
    setActivityMarkers([]);

    const newMarkers: any[] = [];

    locations.forEach(location => {
      // Skip social/personal locations if toggle is off
      if (!showSocialPersonalLocations && socialPersonalCategories.includes(location.category)) {
        return;
      }

      const marker = new window.google.maps.Marker({
        position: { lat: location.lat, lng: location.lng },
        map: map,
        title: `${location.name} - ${location.category}`,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 6,
          fillColor: getCategoryColor(location.category),
          fillOpacity: 1,
          strokeColor: '#FFFFFF',
          strokeWeight: 2
        }
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; max-width: 200px;">
            <strong>${location.name}</strong><br>
            <small>${location.type === 'member' ? location.party : location.court}</small><br>
            <strong>${location.category}</strong><br>
            <small>${location.address}</small>
          </div>
        `
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
        setSelectedLocation(location);
      });

      newMarkers.push(marker);
    });

    setActivityMarkers(newMarkers);
  };

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const getCategoryColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      'Home Addresses': '#DC2626', // Red
      'Investment Properties': '#7C3AED', // Purple
      'Future Ventures': '#059669', // Green
      'Local Hangouts': '#EA580C', // Orange
      'Holiday Favourites': '#0891B2', // Cyan
      'Addresses of the Family': '#BE185D', // Pink
      'Schools, Clubs, Organisations Attended': '#4338CA', // Indigo
      'Business Addresses': '#6366F1', // Blue
      'Other Information': '#6B7280' // Gray
    };
    return colors[category] || '#6B7280';
  };

  const getStatusColor = () => {
    switch (gpsStatus.permission) {
      case 'granted': return gpsStatus.error ? '#F59E0B' : '#10B981';
      case 'denied': return '#EF4444';
      case 'unavailable': return '#6B7280';
      default: return '#00CED1';
    }
  };

  const getStatusMessage = () => {
    if (!mapsLoaded) {
      return '🗺️ Loading Google Maps...';
    }
    
    switch (gpsStatus.permission) {
      case 'pending':
        return '📍 Requesting location permission to show nearby parliament activities...';
      case 'granted':
        if (gpsStatus.error) {
          return `⚠️ Location enabled but: ${gpsStatus.error}`;
        }
        return `✅ Location enabled. Accuracy: ${gpsStatus.accuracy ? Math.round(gpsStatus.accuracy) + 'm' : 'Unknown'}`;
      case 'denied':
        return `❌ Location access denied: ${gpsStatus.error}`;
      case 'unavailable':
        return `❌ GPS unavailable: ${gpsStatus.error}`;
      default:
        return '📍 Initializing GPS...';
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: Colors.background }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '16px',
        backgroundColor: Colors.surface,
        borderBottom: `1px solid ${Colors.grey.light}`
      }}>
        <button
          style={{
            background: 'none',
            border: 'none',
            fontSize: '24px',
            marginRight: '16px',
            cursor: 'pointer'
          }}
          onClick={() => navigate('/')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: 0 }}>
          Parliament and Judge Activities Relative to You
        </h1>
      </div>

      {/* GPS Status Banner */}
      <div style={{ 
        backgroundColor: getStatusColor(), 
        color: Colors.text.white, 
        padding: '16px', 
        textAlign: 'center' 
      }}>
        <p style={{ margin: 0, fontSize: '14px' }}>
          {getStatusMessage()}
        </p>
      </div>

      {/* Google Maps Container */}
      <div style={{
        backgroundColor: Colors.surface,
        margin: '16px',
        borderRadius: '12px',
        padding: '16px',
        position: 'relative'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '12px' }}>
          Live Activity Map
        </h3>
        
        <div style={{
          fontSize: '12px',
          color: Colors.text.light,
          marginBottom: '12px',
          fontStyle: 'italic'
        }}>
          Powered by Google Maps
        </div>
        
        {/* Google Maps */}
        <div 
          ref={mapRef}
          style={{
            width: '100%',
            height: '400px',
            borderRadius: '8px',
            border: '2px solid #00CED1',
            backgroundColor: '#f0f0f0'
          }}
        />
        
        {!mapsLoaded && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🗺️</div>
            <p style={{ margin: 0, fontSize: '14px', color: Colors.text.secondary }}>
              Loading Google Maps...
            </p>
          </div>
        )}
      </div>

      {/* Enhanced Legend */}
      <div style={{
        backgroundColor: Colors.surface,
        margin: '16px',
        borderRadius: '12px',
        padding: '16px'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '12px' }}>
          Activity Legend
        </h3>
        
        {/* Toggle Switch for Social/Personal Locations */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '16px',
          paddingBottom: '12px',
          borderBottom: `1px solid ${Colors.grey.light}`
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ marginRight: '8px', fontSize: '16px' }}>👥</span>
            <span style={{ fontSize: '14px', color: Colors.text.secondary, fontWeight: '500' }}>
              Show Social & Personal Activities
            </span>
          </div>
          <button
            onClick={() => setShowSocialPersonalLocations(!showSocialPersonalLocations)}
            style={{
              backgroundColor: showSocialPersonalLocations ? Colors.primary : Colors.grey.light,
              border: 'none',
              borderRadius: '20px',
              width: '50px',
              height: '28px',
              position: 'relative',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            <div
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                backgroundColor: Colors.white,
                position: 'absolute',
                top: '3px',
                left: showSocialPersonalLocations ? '25px' : '3px',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px'
              }}
            >
              {showSocialPersonalLocations ? '✓' : '✕'}
            </div>
          </button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: '12px' }}>
            <div style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: '#00CED1',
              marginRight: '8px',
              border: '2px solid white'
            }} />
            <span style={{ color: Colors.text.secondary }}>Your Location</span>
          </div>
          {[
            { category: 'Home Addresses', color: '#DC2626' },
            { category: 'Investment Properties', color: '#7C3AED' },
            { category: 'Future Ventures', color: '#059669' },
            { category: 'Local Hangouts', color: '#EA580C' },
            { category: 'Holiday Favourites', color: '#0891B2' },
            { category: 'Addresses of the Family', color: '#BE185D' },
            { category: 'Schools, Clubs, Organisations Attended', color: '#4338CA' },
            { category: 'Business Addresses', color: '#6366F1' }
          ].map(item => (
            <div key={item.category} style={{ display: 'flex', alignItems: 'center', fontSize: '12px' }}>
              <div style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: item.color,
                marginRight: '8px',
                border: '1px solid white',
                opacity: (!showSocialPersonalLocations && socialPersonalCategories.includes(item.category)) ? 0.3 : 1
              }} />
              <span style={{ 
                color: Colors.text.secondary,
                opacity: (!showSocialPersonalLocations && socialPersonalCategories.includes(item.category)) ? 0.3 : 1
              }}>
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* No Activities Message */}
      {nearbyLocations.length === 0 && gpsStatus.permission !== 'pending' && mapsLoaded && (
        <div style={{
          backgroundColor: Colors.surface,
          margin: '16px',
          borderRadius: '12px',
          padding: '16px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '8px' }}>
            No Activities Yet
          </h3>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px' }}>
            Parliament and judge activities will appear on the map as admins verify and add location data to member profiles.
          </p>
        </div>
      )}

      {/* Location Detail Modal */}
      {selectedLocation && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: Colors.surface,
            borderRadius: '16px',
            padding: '20px',
            width: '90%',
            maxWidth: '400px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: 0 }}>
                Parliament Activity
              </h3>
              <button
                onClick={() => setSelectedLocation(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                ×
              </button>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 4px 0' }}>
                {selectedLocation.name}
              </h4>
              <p style={{ fontSize: '14px', color: Colors.text.secondary, margin: '0 0 4px 0' }}>
                {selectedLocation.type === 'member' ? selectedLocation.party : selectedLocation.court}
              </p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: getCategoryColor(selectedLocation.category),
                  marginRight: '8px'
                }} />
                <span style={{ fontSize: '14px', fontWeight: '600', color: Colors.text.primary }}>
                  {selectedLocation.category}
                </span>
              </div>
              <p style={{ fontSize: '14px', color: Colors.text.secondary, margin: '0 0 8px 20px' }}>
                📍 {selectedLocation.address}
              </p>
            </div>

            <button
              style={{
                width: '100%',
                backgroundColor: Colors.primary,
                color: Colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '12px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
              onClick={() => {
                setSelectedLocation(null);
                navigate(`/${selectedLocation.type}/${selectedLocation.id}`);
              }}
            >
              View Full Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};