import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PARLIAMENT_MEMBERS } from '../data/parliamentMembers.ts';
import { AUSTRALIAN_JUDGES } from '../data/judges.ts';
import { INFORMATION_CATEGORIES } from '../constants/informationCategories.ts';

interface LocationData {
  id: string;
  name: string;
  type: 'member' | 'judge';
  party?: string;
  court?: string;
  category: string;
  address: string;
  lat: number;
  lng: number;
  distance?: number;
}

export const ProximityMapScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [nearbyLocations, setNearbyLocations] = useState<LocationData[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [gpsStatus, setGpsStatus] = useState<{
    permission: 'pending' | 'granted' | 'denied';
    error?: string;
  }>({ permission: 'pending' });
  const [mapsLoaded, setMapsLoaded] = useState(false);
  const [showSocialPersonalLocations, setShowSocialPersonalLocations] = useState(true);

  const socialPersonalCategories = [
    'Local Hangouts',
    'Holiday Favourites', 
    'Addresses of the Family',
    'Schools, Clubs, Organisations Attended'
  ];

  const getCategoryColor = (category: string) => {
    const colorMap: { [key: string]: string } = {
      'Home Addresses': '#DC2626',
      'Investment Properties': '#7C3AED',
      'Future Ventures': '#059669',
      'Local Hangouts': '#EA580C',
      'Holiday Favourites': '#0891B2',
      'Addresses of the Family': '#BE185D',
      'Schools, Clubs, Organisations Attended': '#4338CA',
      'Business Addresses': '#6366F1'
    };
    return colorMap[category] || colors.grey.medium;
  };

  useEffect(() => {
    // Request location permission
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          setGpsStatus({ permission: 'granted' });
          
          // Mock nearby locations based on user location
          const mockLocations: LocationData[] = [
            {
              id: 'member-1',
              name: 'Anthony Albanese',
              type: 'member',
              party: 'Labor',
              category: 'Home Addresses',
              address: 'Marrickville, NSW',
              lat: location.lat + 0.01,
              lng: location.lng + 0.01,
              distance: 1.2
            },
            {
              id: 'judge-1',
              name: 'Susan Kiefel',
              type: 'judge',
              court: 'High Court',
              category: 'Business Addresses',
              address: 'High Court of Australia, Canberra',
              lat: location.lat - 0.02,
              lng: location.lng + 0.015,
              distance: 2.8
            }
          ];
          
          setNearbyLocations(mockLocations);
          setMapsLoaded(true);
        },
        (error) => {
          setGpsStatus({ 
            permission: 'denied', 
            error: error.message 
          });
          setMapsLoaded(true);
        }
      );
    } else {
      setGpsStatus({ 
        permission: 'denied', 
        error: 'Geolocation not supported' 
      });
      setMapsLoaded(true);
    }
  }, []);

  const filteredLocations = showSocialPersonalLocations 
    ? nearbyLocations 
    : nearbyLocations.filter(loc => !socialPersonalCategories.includes(loc.category));

  return (
    <div style={{ minHeight: '100vh', backgroundColor: colors.background, paddingBottom: '80px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '16px',
        backgroundColor: colors.surface,
        borderBottom: `1px solid ${colors.grey.light}`
      }}>
        <button
          style={{
            background: 'none',
            border: 'none',
            fontSize: '24px',
            marginRight: '16px',
            cursor: 'pointer',
            color: colors.text.primary
          }}
          onClick={() => navigate('/')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
          Proximity Activities
        </h1>
      </div>

      {/* GPS Status */}
      {gpsStatus.permission === 'pending' && (
        <div style={{
          backgroundColor: colors.primary,
          color: colors.text.white,
          padding: '16px',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, fontSize: '14px' }}>
            📍 Requesting location access to show nearby parliament activities...
          </p>
        </div>
      )}

      {gpsStatus.permission === 'denied' && (
        <div style={{
          backgroundColor: '#EF4444',
          color: colors.text.white,
          padding: '16px',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, fontSize: '14px' }}>
            ❌ Location access denied. Enable location services to see nearby activities.
          </p>
        </div>
      )}

      {/* Map Container */}
      <div style={{
        height: '300px',
        backgroundColor: colors.surface,
        margin: '16px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {userLocation && mapsLoaded ? (
          <div style={{ 
            width: '100%', 
            height: '100%', 
            backgroundColor: '#E5E7EB',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {/* User Location Marker */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              backgroundColor: colors.primary,
              border: '3px solid white',
              zIndex: 2
            }} />
            
            {/* Nearby Location Markers */}
            {filteredLocations.map((location, index) => (
              <div
                key={location.id}
                onClick={() => setSelectedLocation(location)}
                style={{
                  position: 'absolute',
                  top: `${45 + (index * 10)}%`,
                  left: `${45 + (index * 15)}%`,
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: getCategoryColor(location.category),
                  border: '2px solid white',
                  cursor: 'pointer',
                  zIndex: 1
                }}
              />
            ))}
            
            <div style={{
              position: 'absolute',
              bottom: '8px',
              right: '8px',
              fontSize: '10px',
              color: colors.text.light,
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              padding: '4px 8px',
              borderRadius: '4px'
            }}>
              Interactive Map
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
            <p style={{ margin: 0, fontSize: '14px', color: colors.text.secondary }}>
              Loading Google Maps...
            </p>
          </div>
        )}
      </div>

      {/* Enhanced Legend */}
      <div style={{
        backgroundColor: colors.surface,
        margin: '16px',
        borderRadius: '12px',
        padding: '16px'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '12px' }}>
          Activity Legend
        </h3>
        
        {/* Toggle Switch for Social/Personal Locations */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '16px',
          paddingBottom: '12px',
          borderBottom: `1px solid ${colors.grey.light}`
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ marginRight: '8px', fontSize: '16px' }}>👥</span>
            <span style={{ fontSize: '14px', color: colors.text.secondary, fontWeight: '500' }}>
              Show Social & Personal Activities
            </span>
          </div>
          <button
            onClick={() => setShowSocialPersonalLocations(!showSocialPersonalLocations)}
            style={{
              backgroundColor: showSocialPersonalLocations ? colors.primary : colors.grey.light,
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
                backgroundColor: colors.white,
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
            <span style={{ color: colors.text.secondary }}>Your Location</span>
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
                color: colors.text.secondary,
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
          backgroundColor: colors.surface,
          margin: '16px',
          borderRadius: '12px',
          padding: '16px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '8px' }}>
            No Activities Yet
          </h3>
          <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '20px' }}>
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
            backgroundColor: colors.surface,
            borderRadius: '16px',
            padding: '20px',
            width: '90%',
            maxWidth: '400px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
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
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 4px 0' }}>
                {selectedLocation.name}
              </h4>
              <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 4px 0' }}>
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
                <span style={{ fontSize: '14px', fontWeight: '600', color: colors.text.primary }}>
                  {selectedLocation.category}
                </span>
              </div>
              <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 8px 20px' }}>
                📍 {selectedLocation.address}
              </p>
            </div>

            <button
              style={{
                width: '100%',
                backgroundColor: colors.primary,
                color: colors.text.white,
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

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};