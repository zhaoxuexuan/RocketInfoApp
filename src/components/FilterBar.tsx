import { useState, useEffect, useRef } from 'react';
import type { TimeRange } from '@/types/launch';
import { countryCodeMap, companyNameMap } from '@/types/launch';
import { ChevronDown, X, Filter, Calendar, Building2, MapPin, Rocket } from 'lucide-react';

interface FilterBarProps {
  countries: string[];
  companies: string[];
  selectedCountry: string | null;
  selectedCompany: string | null;
  selectedCommercial: boolean | null;
  selectedTimeRange: TimeRange;
  selectedStartDate: string | null;
  selectedEndDate: string | null;
  onCountryChange: (country: string | null) => void;
  onCompanyChange: (company: string | null) => void;
  onCommercialChange: (isCommercial: boolean | null) => void;
  onTimeRangeChange: (timeRange: TimeRange) => void;
  onStartDateChange: (date: string | null) => void;
  onEndDateChange: (date: string | null) => void;
  onReset: () => void;
}

const timeRangeOptions: { value: TimeRange; label: string }[] = [
  { value: 'upcoming', label: '计划发射' },
  { value: 'past_month', label: '过去一个月' },
  { value: 'past_year', label: '过去一年' },
  { value: 'custom', label: '自定义时间范围' },
  { value: '2026', label: '2026年' },
  { value: '2025', label: '2025年' },
  { value: '2024', label: '2024年' },
  { value: '2023', label: '2023年' },
  { value: '2022', label: '2022年' },
  { value: '2021', label: '2021年' },
  { value: '2020', label: '2020年' },
  { value: '2019', label: '2019年' },
  { value: '2018', label: '2018年' },
  { value: '2017', label: '2017年' },
  { value: '2016', label: '2016年' },
  { value: '2015', label: '2015年' },
  { value: '2014', label: '2014年' },
  { value: '2013', label: '2013年' },
  { value: '2012', label: '2012年' },
  { value: '2011', label: '2011年' },
  { value: '2010', label: '2010年' },
  { value: '2009', label: '2009年' },
  { value: '2008', label: '2008年' },
  { value: '2007', label: '2007年' },
  { value: '2006', label: '2006年' },
  { value: 'all', label: '历史全部' },
];

const commercialOptions: { value: boolean | null; label: string }[] = [
  { value: null, label: '全部' },
  { value: true, label: '商业火箭' },
  { value: false, label: '非商业' },
];

// 下拉菜单组件
function DropdownMenu({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden"
    >
      {children}
    </div>
  );
}

export function FilterBar({
  countries,
  companies,
  selectedCountry,
  selectedCompany,
  selectedCommercial,
  selectedTimeRange,
  selectedStartDate,
  selectedEndDate,
  onCountryChange,
  onCompanyChange,
  onCommercialChange,
  onTimeRangeChange,
  onStartDateChange,
  onEndDateChange,
  onReset,
}: FilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const closeAllDropdowns = () => setOpenDropdown(null);

  const hasActiveFilters = selectedCountry || selectedCompany || selectedCommercial !== null || selectedTimeRange !== 'past_month';

  const getTimeRangeLabel = (value: TimeRange) => {
    return timeRangeOptions.find(opt => opt.value === value)?.label || '过去一个月';
  };

  const getCountryLabel = (code: string) => {
    return countryCodeMap[code] || code;
  };

  const getCompanyLabel = (name: string) => {
    return companyNameMap[name] || name;
  };

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
      {/* 主筛选栏 */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
          {/* 筛选按钮 */}
          <button
            onClick={() => setOpenDropdown(openDropdown === 'filter' ? null : 'filter')}
            className={`
              flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap
              transition-all duration-200 border
              ${openDropdown === 'filter' || hasActiveFilters
                ? 'bg-blue-100 text-blue-700 border-blue-200 shadow-sm' 
                : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'}
            `}
          >
            <Filter className="w-4 h-4" />
            筛选
            {hasActiveFilters && (
              <span className="ml-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                {[selectedCountry, selectedCompany, selectedCommercial !== null ? 'x' : null, selectedTimeRange !== 'past_month' ? 'x' : null]
                  .filter(Boolean).length}
              </span>
            )}
          </button>

          {/* 紧凑显示当前筛选的各维度取值 */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* 时间范围筛选 */}
            <span className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">
              <Calendar className="w-3 h-3" />
              {getTimeRangeLabel(selectedTimeRange)}
              {selectedTimeRange !== 'past_month' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTimeRangeChange('past_month');
                  }}
                  className="w-3 h-3 text-blue-400 hover:text-blue-600 flex items-center justify-center transition-colors"
                  aria-label="清除时间筛选"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </span>

            {/* 国家筛选 */}
            <span className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">
              <MapPin className="w-3 h-3" />
              {selectedCountry ? getCountryLabel(selectedCountry) : '全部国家'}
              {selectedCountry && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onCountryChange(null);
                  }}
                  className="w-3 h-3 text-blue-400 hover:text-blue-600 flex items-center justify-center transition-colors"
                  aria-label="清除国家筛选"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </span>

            {/* 企业筛选 */}
            <span className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">
              <Building2 className="w-3 h-3" />
              {selectedCompany ? getCompanyLabel(selectedCompany) : '全部企业'}
              {selectedCompany && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onCompanyChange(null);
                  }}
                  className="w-3 h-3 text-blue-400 hover:text-blue-600 flex items-center justify-center transition-colors"
                  aria-label="清除企业筛选"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </span>

            {/* 商业火箭筛选 */}
            <span className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">
              <Rocket className="w-3 h-3" />
              {commercialOptions.find(opt => opt.value === selectedCommercial)?.label || '全部类型'}
              {selectedCommercial !== null && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onCommercialChange(null);
                  }}
                  className="w-3 h-3 text-blue-400 hover:text-blue-600 flex items-center justify-center transition-colors"
                  aria-label="清除类型筛选"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </span>

            {/* 重置按钮 */}
            {hasActiveFilters && (
              <button
                onClick={onReset}
                className="flex items-center gap-1 px-2 py-1 rounded-full text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200"
              >
                <X className="w-3 h-3" />
                重置
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 展开的筛选面板 */}
      {openDropdown === 'filter' && (
        <div className="px-4 pb-4 border-t border-gray-100 pt-3">
          <div className="space-y-4">
            {/* 时间筛选 */}
            <div>
              <label className="text-xs font-medium text-gray-500 mb-2 block">时间范围</label>
              <div className="relative">
                <select
                  value={selectedTimeRange}
                  onChange={(e) => onTimeRangeChange(e.target.value as TimeRange)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {timeRangeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 自定义时间范围 */}
            {selectedTimeRange === 'custom' && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-500 mb-2 block">自定义时间范围</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">开始时间</label>
                    <input
                      type="date"
                      value={selectedStartDate || ''}
                      onChange={(e) => onStartDateChange(e.target.value || null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">结束时间</label>
                    <input
                      type="date"
                      value={selectedEndDate || ''}
                      onChange={(e) => onEndDateChange(e.target.value || null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 国家筛选 */}
            {countries.length > 0 && (
              <div>
                <label className="text-xs font-medium text-gray-500 mb-2 block">发射国家</label>
                <div className="relative">
                  <select
                    value={selectedCountry || ''}
                    onChange={(e) => onCountryChange(e.target.value || null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">全部国家</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {getCountryLabel(country)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* 企业筛选 */}
            {companies.length > 0 && (
              <div>
                <label className="text-xs font-medium text-gray-500 mb-2 block">发射企业</label>
                <div className="relative">
                  <select
                    value={selectedCompany || ''}
                    onChange={(e) => onCompanyChange(e.target.value || null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">全部企业</option>
                    {companies.map((company) => (
                      <option key={company} value={company}>
                        {getCompanyLabel(company)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* 商业火箭筛选 */}
            <div>
              <label className="text-xs font-medium text-gray-500 mb-2 block">火箭类型</label>
              <div className="relative">
                <select
                  value={selectedCommercial === null ? '' : String(selectedCommercial)}
                  onChange={(e) => onCommercialChange(e.target.value === '' ? null : (e.target.value === 'true'))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {commercialOptions.map((option) => (
                    <option key={String(option.value)} value={option.value === null ? '' : String(option.value)}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 确定按钮 */}
            <div className="flex justify-end mt-4">
              <button
                onClick={closeAllDropdowns}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                确定筛选
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
