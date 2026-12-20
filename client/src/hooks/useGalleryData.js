import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import {
  DEMO_ARTWORKS,
  DEMO_COLLECTIONS,
  DEMO_EXHIBITIONS,
} from '../utils/demoData.js';

export function useArtworks(params = {}) {
  const [artworks, setArtworks] = useState([]);
  const [mediums, setMediums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);

  const paramKey = JSON.stringify(params);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get('/artworks', { params })
      .then((res) => {
        if (!active) return;
        const list = res.data?.data || [];
        if (list.length === 0 && !Object.values(params).some(Boolean)) {
          setArtworks(DEMO_ARTWORKS);
          setMediums([...new Set(DEMO_ARTWORKS.map((a) => a.medium))]);
          setIsDemo(true);
        } else {
          setArtworks(list);
          setMediums(res.data?.meta?.mediums || [...new Set(list.map((a) => a.medium).filter(Boolean))]);
          setIsDemo(false);
        }
      })
      .catch(() => {
        if (!active) return;
        let filtered = [...DEMO_ARTWORKS];
        if (params.status) filtered = filtered.filter((a) => a.status === params.status);
        if (params.category) filtered = filtered.filter((a) => a.category === params.category);
        if (params.collection) filtered = filtered.filter((a) => a.collection?.slug === params.collection);
        if (params.medium) filtered = filtered.filter((a) => a.medium === params.medium);
        if (params.featured) filtered = filtered.filter((a) => a.isFeatured);
        setArtworks(filtered);
        setMediums([...new Set(DEMO_ARTWORKS.map((a) => a.medium))]);
        setIsDemo(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [paramKey]);

  return { artworks, mediums, loading, isDemo };
}

export function useCollections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get('/collections')
      .then((res) => {
        if (!active) return;
        const list = res.data?.data || [];
        setCollections(list.length ? list : DEMO_COLLECTIONS);
      })
      .catch(() => {
        if (active) setCollections(DEMO_COLLECTIONS);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { collections, loading };
}

export function useExhibitions() {
  const [exhibitions, setExhibitions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get('/exhibitions')
      .then((res) => {
        if (!active) return;
        const list = res.data?.data || [];
        setExhibitions(list.length ? list : DEMO_EXHIBITIONS);
      })
      .catch(() => {
        if (active) setExhibitions(DEMO_EXHIBITIONS);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { exhibitions, loading };
}
