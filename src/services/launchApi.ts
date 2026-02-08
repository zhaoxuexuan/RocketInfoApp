import type { LaunchResponse, Launch, TimeRange } from '@/types/launch';

const API_BASE_URL = 'https://ll.thespacedevs.com/2.2.0';

// 获取火箭发射列表
export async function fetchLaunches(
  timeRange: TimeRange = 'past_month',
  offset: number = 0,
  limit: number = 20,
  customStartDate?: string | null,
  customEndDate?: string | null
): Promise<LaunchResponse> {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());
  
  let startDate: string | null = null;
  let endDate: string | null = null;
  
  if (timeRange === 'custom' && customStartDate && customEndDate) {
    startDate = customStartDate;
    endDate = customEndDate;
  } else {
    const dateRange = getDateRangeForTimeFilter(timeRange);
    startDate = dateRange.startDate;
    endDate = dateRange.endDate;
  }
  
  if (startDate) {
    params.append('window_start__gte', startDate);
  }
  if (endDate) {
    params.append('window_end__lte', endDate);
  }
  
  // 对于即将发射的任务，按时间升序排列
  if (timeRange === 'upcoming') {
    params.append('ordering', 'net');
  } else {
    params.append('ordering', '-net');
  }
  
  const url = `${API_BASE_URL}/launch/?${params.toString()}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`API请求失败: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('获取发射数据失败:', error);
    throw error;
  }
}

// 搜索发射任务
export async function searchLaunches(
  query: string,
  offset: number = 0,
  limit: number = 20
): Promise<LaunchResponse> {
  const params = new URLSearchParams();
  params.append('search', query);
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());
  params.append('ordering', '-net');
  
  const url = `${API_BASE_URL}/launch/?${params.toString()}`;
  
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API请求失败: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('搜索发射数据失败:', error);
    throw error;
  }
}

// 获取单个发射详情
export async function fetchLaunchDetail(id: string): Promise<Launch> {
  const url = `${API_BASE_URL}/launch/${id}/`;
  
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API请求失败: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('获取发射详情失败:', error);
    throw error;
  }
}

// 根据时间筛选条件获取日期范围
function getDateRangeForTimeFilter(timeRange: TimeRange): { startDate: string | null; endDate: string | null } {
  const now = new Date();
  
  switch (timeRange) {
    case 'upcoming':
      return {
        startDate: now.toISOString().split('T')[0],
        endDate: null,
      };
      
    case 'past_month':
      const oneMonthAgo = new Date();
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
      return {
        startDate: oneMonthAgo.toISOString().split('T')[0],
        endDate: now.toISOString().split('T')[0],
      };
      
    case 'past_year':
      const oneYearAgo = new Date();
      oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
      return {
        startDate: oneYearAgo.toISOString().split('T')[0],
        endDate: now.toISOString().split('T')[0],
      };
      
    case '2026':
      return {
        startDate: '2026-01-01',
        endDate: '2026-12-31',
      };
    case '2025':
      return {
        startDate: '2025-01-01',
        endDate: '2025-12-31',
      };
    case '2024':
      return {
        startDate: '2024-01-01',
        endDate: '2024-12-31',
      };
    case '2023':
      return {
        startDate: '2023-01-01',
        endDate: '2023-12-31',
      };
    case '2022':
      return {
        startDate: '2022-01-01',
        endDate: '2022-12-31',
      };
    case '2021':
      return {
        startDate: '2021-01-01',
        endDate: '2021-12-31',
      };
    case '2020':
      return {
        startDate: '2020-01-01',
        endDate: '2020-12-31',
      };
    case '2019':
      return {
        startDate: '2019-01-01',
        endDate: '2019-12-31',
      };
    case '2018':
      return {
        startDate: '2018-01-01',
        endDate: '2018-12-31',
      };
    case '2017':
      return {
        startDate: '2017-01-01',
        endDate: '2017-12-31',
      };
    case '2016':
      return {
        startDate: '2016-01-01',
        endDate: '2016-12-31',
      };
    case '2015':
      return {
        startDate: '2015-01-01',
        endDate: '2015-12-31',
      };
    case '2014':
      return {
        startDate: '2014-01-01',
        endDate: '2014-12-31',
      };
    case '2013':
      return {
        startDate: '2013-01-01',
        endDate: '2013-12-31',
      };
    case '2012':
      return {
        startDate: '2012-01-01',
        endDate: '2012-12-31',
      };
    case '2011':
      return {
        startDate: '2011-01-01',
        endDate: '2011-12-31',
      };
    case '2010':
      return {
        startDate: '2010-01-01',
        endDate: '2010-12-31',
      };
    case '2009':
      return {
        startDate: '2009-01-01',
        endDate: '2009-12-31',
      };
    case '2008':
      return {
        startDate: '2008-01-01',
        endDate: '2008-12-31',
      };
    case '2007':
      return {
        startDate: '2007-01-01',
        endDate: '2007-12-31',
      };
    case '2006':
      return {
        startDate: '2006-01-01',
        endDate: '2006-12-31',
      };
      
    case 'all':
    default:
      return {
        startDate: null,
        endDate: null,
      };
  }
}

// 缓存机制
const launchCache = new Map<string, { data: Launch[]; timestamp: number }>();
const CACHE_DURATION = 1000 * 60 * 5; // 5分钟缓存

// 获取所有发射数据（用于客户端筛选）
export async function fetchAllLaunchesForFilter(
  timeRange: TimeRange = 'past_month',
  customStartDate?: string | null,
  customEndDate?: string | null
): Promise<Launch[]> {
  // 检查缓存
  const cacheKey = `all_launches_${timeRange}_${customStartDate || ''}_${customEndDate || ''}`;
  const cachedData = launchCache.get(cacheKey);
  const now = Date.now();
  
  if (cachedData && (now - cachedData.timestamp) < CACHE_DURATION) {
    console.log('使用缓存数据');
    return cachedData.data;
  }
  
  const allLaunches: Launch[] = [];
  let offset = 0;
  const limit = 100;
  let hasMore = true;
  let retries = 0;
  const maxRetries = 3;
  
  while (hasMore && offset < 1000) { // 限制最多获取1000条
    try {
      const response = await fetchLaunches(timeRange, offset, limit, customStartDate, customEndDate);
      allLaunches.push(...response.results);
      
      hasMore = response.next !== null;
      offset += limit;
      
      // 增加延迟避免请求过快
      if (hasMore) {
        await new Promise(resolve => setTimeout(resolve, 500)); // 增加到500ms
      }
      
      // 重置重试计数
      retries = 0;
    } catch (error: any) {
      console.error('获取数据失败:', error);
      
      // 处理429错误
      if (error.message?.includes('429') && retries < maxRetries) {
        retries++;
        const backoffTime = 1000 * Math.pow(2, retries); // 指数退避
        console.log(`API速率限制，${backoffTime}ms后重试...`);
        await new Promise(resolve => setTimeout(resolve, backoffTime));
        // 不break，继续循环
      } else {
        break;
      }
    }
  }
  
  // 缓存结果
  if (allLaunches.length > 0) {
    launchCache.set(cacheKey, { data: allLaunches, timestamp: now });
  }
  
  return allLaunches;
}
