import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { countryCodeMap, companyNameMap, rocketImageMap, ROCKET_IMAGE_BASE_URL } from '@/types/launch';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 格式化日期为本地时间
export function formatLocalDate(dateString: string): string {
  if (!dateString) return '未知';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '未知';
  
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

// 格式化日期为UTC时间
export function formatUTCDate(dateString: string): string {
  if (!dateString) return '未知';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '未知';
  
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }) + ' UTC';
}

// 获取国家名称
export function getCountryName(countryCode: string): string {
  if (!countryCode) return '未知';
  return countryCodeMap[countryCode] || countryCode;
}

// 获取企业名称（中文）
export function getCompanyName(companyName: string): string {
  if (!companyName) return '未知';
  
  // 尝试直接匹配
  if (companyNameMap[companyName]) {
    return companyNameMap[companyName];
  }
  
  // 尝试部分匹配
  for (const [key, value] of Object.entries(companyNameMap)) {
    if (companyName.toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }
  
  return companyName;
}

// 获取火箭图片URL
export function getRocketImageUrl(rocketName: string, apiImageUrl: string | null): string {
  // 优先使用GitHub仓库的图片
  if (rocketName) {
    // 尝试直接匹配
    if (rocketImageMap[rocketName]) {
      return `${ROCKET_IMAGE_BASE_URL}${rocketImageMap[rocketName]}`;
    }
    
    // 尝试部分匹配
    for (const [key, value] of Object.entries(rocketImageMap)) {
      if (rocketName.toLowerCase().includes(key.toLowerCase())) {
        return `${ROCKET_IMAGE_BASE_URL}${value}`;
      }
    }
  }
  
  // 回退到API提供的图片
  if (apiImageUrl) {
    return apiImageUrl;
  }
  
  // 默认占位图
  return '/rocket-placeholder.svg';
}

// 判断是否为首飞
export function isFirstFlight(launch: any): boolean {
  // 检查是否为该火箭配置的首次飞行
  return launch.orbital_launch_attempt_count === 1 || 
         launch.rocket?.configuration?.id === launch.orbital_launch_attempt_count;
}

// 判断是否为商业火箭
export function isCommercialRocket(launch: any): boolean {
  const providerType = launch.launch_service_provider?.type?.toLowerCase() || '';
  return providerType === 'commercial' || providerType === 'private';
}

// 获取发射状态样式
export function getStatusStyle(statusAbbrev: string): { bg: string; text: string; border: string } {
  switch (statusAbbrev?.toLowerCase()) {
    case 'success':
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
      };
    case 'failure':
      return {
        bg: 'bg-red-50',
        text: 'text-red-700',
        border: 'border-red-200',
      };
    case 'partial failure':
      return {
        bg: 'bg-orange-50',
        text: 'text-orange-700',
        border: 'border-orange-200',
      };
    case 'in flight':
    case 'go':
      return {
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-200',
      };
    case 'hold':
    case 'tbd':
    case 'to be determined':
      return {
        bg: 'bg-yellow-50',
        text: 'text-yellow-700',
        border: 'border-yellow-200',
      };
    default:
      return {
        bg: 'bg-gray-50',
        text: 'text-gray-700',
        border: 'border-gray-200',
      };
  }
}

// 获取发射状态中文
export function getStatusText(statusAbbrev: string): string {
  switch (statusAbbrev?.toLowerCase()) {
    case 'success':
      return '发射成功';
    case 'failure':
      return '发射失败';
    case 'partial failure':
      return '部分成功';
    case 'in flight':
      return '飞行中';
    case 'go':
      return '准备发射';
    case 'hold':
      return '暂停';
    case 'tbd':
    case 'to be determined':
      return '待定';
    default:
      return statusAbbrev || '未知';
  }
}

// 截断文本
export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

// 从发射数据中提取唯一的国家和企业列表
export function extractFilterOptions(launches: any[]) {
  const countries = new Set<string>();
  const companies = new Set<string>();
  
  launches.forEach(launch => {
    const countryCode = launch.pad?.country_code || launch.pad?.location?.country_code;
    if (countryCode) {
      countries.add(countryCode);
    }
    
    const company = launch.launch_service_provider?.name;
    if (company) {
      companies.add(company);
    }
  });
  
  return {
    countries: Array.from(countries).sort(),
    companies: Array.from(companies).sort(),
  };
}
