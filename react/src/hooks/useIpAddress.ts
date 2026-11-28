import { useState, useEffect } from 'react';

interface LocationData {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
  isp?: string;
  ipv6?: string;
}

interface IpData {
  ip: string;
  location: LocationData | null;
}

import { useIsMounted } from './useIsMounted';

export const useIpAddress = () => {
  const [ipData, setIpData] = useState<IpData>({ ip: '', location: null });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isMounted = useIsMounted();

  useEffect(() => {
    if (!isMounted) return;

    const fetchData = async () => {
      try {
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        if (!ipResponse.ok) {
          throw new Error(`IP lookup failed: ${ipResponse.status}`);
        }
        const ipResult = (await ipResponse.json()) as { ip?: string };
        if (!ipResult.ip) {
          throw new Error('IP address not returned');
        }

        const locationResponse = await fetch(`https://ipapi.co/${ipResult.ip}/json/`);
        if (!locationResponse.ok) {
          throw new Error(`Location lookup failed: ${locationResponse.status}`);
        }
        const locationData = (await locationResponse.json()) as {
          error?: boolean;
          reason?: string;
          city?: string;
          region?: string;
          country_name?: string;
          latitude?: number;
          longitude?: number;
          org?: string;
          ipv6?: string;
        };
        if (locationData.error) {
          throw new Error(locationData.reason || 'Failed to fetch location data');
        }

        const rawCity = locationData.city || '';
        const city = rawCity.includes('-gu') ? 'Seoul' : rawCity;

        setIpData({
          ip: ipResult.ip,
          location: {
            city,
            region: locationData.region || '',
            country: locationData.country_name || '',
            latitude: locationData.latitude ?? 0,
            longitude: locationData.longitude ?? 0,
            isp: locationData.org,
            ipv6: locationData.ipv6 || 'Not detected'
          }
        });
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch location data');
        setLoading(false);
      }
    };

    void fetchData();
  }, [isMounted]);

  return { ipData, loading, error };
}; 