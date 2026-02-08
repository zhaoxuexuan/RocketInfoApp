import { useState, useEffect, useCallback, useRef } from 'react';
import type { Launch, TimeRange } from '@/types/launch';
import { fetchLaunches, fetchAllLaunchesForFilter } from '@/services/launchApi';
import { extractFilterOptions, isCommercialRocket } from '@/lib/utils';

interface UseLaunchesOptions {
  timeRange?: TimeRange;
  pageSize?: number;
  customStartDate?: string | null;
  customEndDate?: string | null;
}

interface UseLaunchesReturn {
  launches: Launch[];
  filteredLaunches: Launch[];
  allLaunches: Launch[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  countries: string[];
  companies: string[];
  totalCount: number;
  totalSuccess: number;
  totalFailure: number;
  loadMore: () => void;
  refresh: () => void;
  filterLaunches: (filters: {
    country?: string | null;
    company?: string | null;
    isCommercial?: boolean | null;
  }) => void;
}

// 模拟数据用于API不可用时
const mockLaunches: Launch[] = [
  {
    id: 'mock-1',
    url: '',
    slug: 'falcon-9-starlink',
    name: 'Falcon 9 | Starlink Group 6-37',
    status: { id: 3, name: 'Launch Successful', abbrev: 'Success', description: '' },
    last_updated: '2024-01-15T12:00:00Z',
    net: '2024-01-14T20:00:00Z',
    window_end: '2024-01-14T20:00:00Z',
    window_start: '2024-01-14T20:00:00Z',
    net_precision: null,
    probability: 95,
    weather_concerns: null,
    holdreason: '',
    failreason: null,
    hashtag: null,
    launch_service_provider: {
      id: 121,
      url: '',
      name: 'SpaceX',
      type: 'Commercial'
    },
    rocket: {
      id: 1,
      configuration: {
        id: 164,
        url: '',
        name: 'Falcon 9',
        family: 'Falcon',
        full_name: 'Falcon 9 Block 5',
        variant: 'Block 5'
      }
    },
    mission: {
      id: 1,
      name: 'Starlink Group 6-37',
      description: 'A batch of 23 Starlink satellites for the internet constellation.',
      launch_designator: null,
      type: 'Communications',
      orbit: { id: 8, name: 'Low Earth Orbit', abbrev: 'LEO' },
      agencies: [],
      info_urls: [],
      vid_urls: []
    },
    pad: {
      id: 80,
      url: '',
      agency_id: 121,
      name: 'Space Launch Complex 40',
      description: null,
      info_url: null,
      wiki_url: '',
      map_url: '',
      latitude: '28.561941',
      longitude: '-80.577357',
      location: {
        id: 12,
        url: '',
        name: 'Cape Canaveral, FL, USA',
        country_code: 'USA',
        description: '',
        map_image: '',
        timezone_name: 'America/New_York',
        total_launch_count: 1000,
        total_landing_count: 100
      },
      country_code: 'USA',
      map_image: '',
      total_launch_count: 200,
      orbital_launch_attempt_count: 200
    },
    webcast_live: false,
    image: null,
    infographic: null,
    program: [],
    orbital_launch_attempt_count: 300,
    location_launch_attempt_count: 1000,
    pad_launch_attempt_count: 200,
    agency_launch_attempt_count: 300,
    orbital_launch_attempt_count_year: 10,
    location_launch_attempt_count_year: 50,
    pad_launch_attempt_count_year: 10,
    agency_launch_attempt_count_year: 10,
    type: 'normal'
  },
  {
    id: 'mock-2',
    url: '',
    slug: 'long-march-5-yaogan',
    name: 'Long March 5 | Yaogan-41',
    status: { id: 3, name: 'Launch Successful', abbrev: 'Success', description: '' },
    last_updated: '2024-01-10T12:00:00Z',
    net: '2024-01-09T08:00:00Z',
    window_end: '2024-01-09T08:00:00Z',
    window_start: '2024-01-09T08:00:00Z',
    net_precision: null,
    probability: 90,
    weather_concerns: null,
    holdreason: '',
    failreason: null,
    hashtag: null,
    launch_service_provider: {
      id: 88,
      url: '',
      name: 'China Aerospace Science and Technology Corporation',
      type: 'Government'
    },
    rocket: {
      id: 2,
      configuration: {
        id: 116,
        url: '',
        name: 'Long March 5',
        family: 'Long March',
        full_name: 'Long March 5',
        variant: ''
      }
    },
    mission: {
      id: 2,
      name: 'Yaogan-41',
      description: 'Chinese reconnaissance satellite.',
      launch_designator: null,
      type: 'Government/Top Secret',
      orbit: { id: 2, name: 'Geostationary Transfer Orbit', abbrev: 'GTO' },
      agencies: [],
      info_urls: [],
      vid_urls: []
    },
    pad: {
      id: 169,
      url: '',
      agency_id: null,
      name: 'Wenchang Space Launch Site',
      description: null,
      info_url: null,
      wiki_url: '',
      map_url: '',
      latitude: '19.614354',
      longitude: '110.951006',
      location: {
        id: 21,
        url: '',
        name: 'Wenchang, Hainan, China',
        country_code: 'CHN',
        description: '',
        map_image: '',
        timezone_name: 'Asia/Shanghai',
        total_launch_count: 30,
        total_landing_count: 0
      },
      country_code: 'CHN',
      map_image: '',
      total_launch_count: 20,
      orbital_launch_attempt_count: 20
    },
    webcast_live: false,
    image: null,
    infographic: null,
    program: [],
    orbital_launch_attempt_count: 15,
    location_launch_attempt_count: 30,
    pad_launch_attempt_count: 20,
    agency_launch_attempt_count: 500,
    orbital_launch_attempt_count_year: 5,
    location_launch_attempt_count_year: 10,
    pad_launch_attempt_count_year: 5,
    agency_launch_attempt_count_year: 50,
    type: 'normal'
  },
  {
    id: 'mock-3',
    url: '',
    slug: 'soyuz-2-1b-oneweb',
    name: 'Soyuz 2.1b | OneWeb 19',
    status: { id: 4, name: 'Launch Failure', abbrev: 'Failure', description: '' },
    last_updated: '2024-01-05T12:00:00Z',
    net: '2024-01-04T14:00:00Z',
    window_end: '2024-01-04T14:00:00Z',
    window_start: '2024-01-04T14:00:00Z',
    net_precision: null,
    probability: 85,
    weather_concerns: null,
    holdreason: '',
    failreason: 'Second stage engine malfunction led to loss of vehicle.',
    hashtag: null,
    launch_service_provider: {
      id: 63,
      url: '',
      name: 'Roscosmos',
      type: 'Government'
    },
    rocket: {
      id: 3,
      configuration: {
        id: 134,
        url: '',
        name: 'Soyuz 2.1b',
        family: 'Soyuz',
        full_name: 'Soyuz 2.1b Fregat',
        variant: 'Fregat'
      }
    },
    mission: {
      id: 3,
      name: 'OneWeb 19',
      description: 'A batch of 36 satellites for the OneWeb internet constellation.',
      launch_designator: null,
      type: 'Communications',
      orbit: { id: 13, name: 'Polar Orbit', abbrev: 'PO' },
      agencies: [],
      info_urls: [],
      vid_urls: []
    },
    pad: {
      id: 29,
      url: '',
      agency_id: null,
      name: 'Site 31/6',
      description: null,
      info_url: null,
      wiki_url: '',
      map_url: '',
      latitude: '46.048',
      longitude: '62.985',
      location: {
        id: 15,
        url: '',
        name: 'Baikonur Cosmodrome, Kazakhstan',
        country_code: 'KAZ',
        description: '',
        map_image: '',
        timezone_name: 'Asia/Qyzylorda',
        total_launch_count: 1500,
        total_landing_count: 0
      },
      country_code: 'KAZ',
      map_image: '',
      total_launch_count: 400,
      orbital_launch_attempt_count: 400
    },
    webcast_live: false,
    image: null,
    infographic: null,
    program: [],
    orbital_launch_attempt_count: 2000,
    location_launch_attempt_count: 1500,
    pad_launch_attempt_count: 400,
    agency_launch_attempt_count: 2000,
    orbital_launch_attempt_count_year: 15,
    location_launch_attempt_count_year: 30,
    pad_launch_attempt_count_year: 10,
    agency_launch_attempt_count_year: 15,
    type: 'normal'
  }
];

export function useLaunches(options: UseLaunchesOptions = {}): UseLaunchesReturn {
  const { timeRange = 'past_month', pageSize = 20, customStartDate = null, customEndDate = null } = options;
  
  const [launches, setLaunches] = useState<Launch[]>([]);
  const [allLaunches, setAllLaunches] = useState<Launch[]>([]);
  const [filteredLaunches, setFilteredLaunches] = useState<Launch[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);
  const [countries, setCountries] = useState<string[]>([]);
  const [companies, setCompanies] = useState<string[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalSuccess, setTotalSuccess] = useState(0);
  const [totalFailure, setTotalFailure] = useState(0);
  
  // 使用ref来避免重复请求
  const isFetchingRef = useRef(false);
  const currentFiltersRef = useRef({ country: null as string | null, company: null as string | null, isCommercial: null as boolean | null });
  const filterTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 防抖函数
  const debounce = <T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): ((...args: Parameters<T>) => void) => {
    return (...args: Parameters<T>) => {
      if (filterTimeoutRef.current) {
        clearTimeout(filterTimeoutRef.current);
      }
      filterTimeoutRef.current = setTimeout(() => {
        func(...args);
      }, wait);
    };
  };

  // 获取数据
  const fetchData = useCallback(async (isLoadMore = false) => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    
    if (!isLoadMore) {
      setLoading(true);
      setOffset(0);
    } else {
      setLoadingMore(true);
    }
    
    setError(null);
    
    try {
      // 尝试获取API数据
      const currentOffset = isLoadMore ? offset : 0;
      const response = await fetchLaunches(timeRange, currentOffset, pageSize, customStartDate, customEndDate);
      
      const newLaunches = response.results;
      
      if (isLoadMore) {
        setLaunches(prev => [...prev, ...newLaunches]);
        setFilteredLaunches(prev => {
          const combined = [...prev, ...newLaunches];
          return applyFilters(combined, currentFiltersRef.current);
        });
      } else {
        setLaunches(newLaunches);
        setFilteredLaunches(applyFilters(newLaunches, currentFiltersRef.current));
      }
      
      setHasMore(response.next !== null);
      setOffset(currentOffset + newLaunches.length);
      setTotalCount(response.count);
      
      // 提取筛选选项
      const allLaunches = isLoadMore ? [...launches, ...newLaunches] : newLaunches;
      const { countries: uniqueCountries, companies: uniqueCompanies } = extractFilterOptions(allLaunches);
      setCountries(uniqueCountries);
      setCompanies(uniqueCompanies);
      
      // 获取完整的发射数据集用于统计
      if (!isLoadMore) {
        try {
          const fullData = await fetchAllLaunchesForFilter(timeRange, customStartDate, customEndDate);
          setAllLaunches(fullData);
          
          // 计算统计信息
          const successCount = fullData.filter(launch => launch.status?.abbrev === 'Success').length;
          const failureCount = fullData.filter(launch => launch.status?.abbrev === 'Failure' || launch.status?.abbrev === 'Partial Failure').length;
          setTotalSuccess(successCount);
          setTotalFailure(failureCount);
        } catch (err) {
          console.warn('获取完整数据集失败，使用当前页面数据进行统计:', err);
          // 使用当前页面数据进行统计
          const currentData = isLoadMore ? [...launches, ...newLaunches] : newLaunches;
          const successCount = currentData.filter(launch => launch.status?.abbrev === 'Success').length;
          const failureCount = currentData.filter(launch => launch.status?.abbrev === 'Failure' || launch.status?.abbrev === 'Partial Failure').length;
          setTotalSuccess(successCount);
          setTotalFailure(failureCount);
          setAllLaunches(currentData);
        }
      }
      
    } catch (err) {
      console.warn('API请求失败，使用模拟数据:', err);
      
      // 使用模拟数据
      const mockData = mockLaunches;
      
      if (!isLoadMore) {
        setLaunches(mockData);
        setAllLaunches(mockData);
        setFilteredLaunches(applyFilters(mockData, currentFiltersRef.current));
        setTotalCount(mockData.length);
        
        const { countries: uniqueCountries, companies: uniqueCompanies } = extractFilterOptions(mockData);
        setCountries(uniqueCountries);
        setCompanies(uniqueCompanies);
      }
      
      setHasMore(false);
      
      // 只在首次加载时显示错误
      if (!isLoadMore && launches.length === 0) {
        setError('无法连接到 Launch Library 2 API，正在使用演示数据。');
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
      isFetchingRef.current = false;
    }
  }, [timeRange, pageSize, offset, launches, customStartDate, customEndDate]);

  // 应用筛选
  const applyFilters = (data: Launch[], filters: { country?: string | null; company?: string | null; isCommercial?: boolean | null }): Launch[] => {
    return data.filter(launch => {
      // 国家筛选
      if (filters.country) {
        const launchCountry = launch.pad?.country_code || launch.pad?.location?.country_code;
        if (launchCountry !== filters.country) return false;
      }
      
      // 企业筛选
      if (filters.company) {
        const launchCompany = launch.launch_service_provider?.name;
        if (launchCompany !== filters.company) return false;
      }
      
      // 商业火箭筛选
      if (filters.isCommercial !== null && filters.isCommercial !== undefined) {
        const isCommercial = isCommercialRocket(launch);
        if (isCommercial !== filters.isCommercial) return false;
      }
      
      return true;
    });
  };

  // 筛选发射数据
  const filterLaunches = useCallback((filters: { country?: string | null; company?: string | null; isCommercial?: boolean | null }) => {
    const newFilters = {
      country: filters.country ?? null,
      company: filters.company ?? null,
      isCommercial: filters.isCommercial ?? null,
    };
    currentFiltersRef.current = newFilters;
    const filtered = applyFilters(allLaunches, newFilters);
    setFilteredLaunches(filtered);
    
    // 更新统计信息
    const successCount = filtered.filter(launch => launch.status?.abbrev === 'Success').length;
    const failureCount = filtered.filter(launch => launch.status?.abbrev === 'Failure' || launch.status?.abbrev === 'Partial Failure').length;
    setTotalSuccess(successCount);
    setTotalFailure(failureCount);
    setTotalCount(filtered.length);
  }, [allLaunches]);

  // 防抖版本的筛选函数
  const debouncedFilterLaunches = useCallback(
    debounce((filters: { country?: string | null; company?: string | null; isCommercial?: boolean | null }) => {
      filterLaunches(filters);
    }, 300),
    [filterLaunches]
  );

  // 加载更多
  const loadMore = useCallback(() => {
    if (!loadingMore && hasMore) {
      fetchData(true);
    }
  }, [loadingMore, hasMore, fetchData]);

  // 刷新
  const refresh = useCallback(() => {
    setLaunches([]);
    setFilteredLaunches([]);
    setOffset(0);
    setHasMore(true);
    fetchData(false);
  }, [fetchData]);

  // 初始加载
  useEffect(() => {
    fetchData(false);
  }, [timeRange]);

  return {
    launches,
    filteredLaunches,
    allLaunches,
    loading,
    loadingMore,
    error,
    hasMore,
    countries,
    companies,
    totalCount,
    totalSuccess,
    totalFailure,
    loadMore,
    refresh,
    filterLaunches,
    debouncedFilterLaunches,
  };
}
