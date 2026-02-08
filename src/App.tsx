import { useState, useCallback, useEffect } from 'react';
import type { TimeRange } from '@/types/launch';
import { useLaunches } from '@/hooks/useLaunches';
import { LaunchCard } from '@/components/LaunchCard';
import { FilterBar } from '@/components/FilterBar';
import { LoadingState, LoadingMore } from '@/components/LoadingState';
import { ErrorState, EmptyState } from '@/components/ErrorState';
import { StatsDashboard } from '@/components/StatsDashboard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Rocket, Satellite, ChevronUp, Zap, Globe, Calendar, BarChart3, List } from 'lucide-react';
import './App.css';

function App() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [selectedCommercial, setSelectedCommercial] = useState<boolean | null>(null);
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>('past_month');
  const [selectedStartDate, setSelectedStartDate] = useState<string | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const {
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
    debouncedFilterLaunches,
  } = useLaunches({ 
    timeRange: selectedTimeRange, 
    pageSize: 10,
    customStartDate: selectedStartDate,
    customEndDate: selectedEndDate
  });

  // 监听筛选条件变化
  useEffect(() => {
    debouncedFilterLaunches({
      country: selectedCountry,
      company: selectedCompany,
      isCommercial: selectedCommercial,
    });
  }, [selectedCountry, selectedCompany, selectedCommercial, debouncedFilterLaunches]);

  // 监听自定义时间范围变化
  useEffect(() => {
    if (selectedTimeRange === 'custom' && selectedStartDate && selectedEndDate) {
      // 当选择自定义时间范围且有开始和结束时间时，触发数据重新获取
      refresh();
    }
  }, [selectedStartDate, selectedEndDate, selectedTimeRange, refresh]);

  // 监听滚动显示返回顶部按钮
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 返回顶部
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 重置所有筛选
  const handleReset = useCallback(() => {
    setSelectedCountry(null);
    setSelectedCompany(null);
    setSelectedCommercial(null);
    setSelectedTimeRange('past_month');
    setSelectedStartDate(null);
    setSelectedEndDate(null);
  }, []);

  // 处理时间范围变化
  const handleTimeRangeChange = useCallback((timeRange: TimeRange) => {
    setSelectedTimeRange(timeRange);
    // 时间范围变化会触发重新获取数据
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white p-2.5 rounded-xl">
              <img src="/RocketX.png" alt="RocketX" className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">全球火箭发射</h1>
              <p className="text-sm text-blue-200">Launch Library 2 数据</p>
            </div>
          </div>
          
          {/* 当前日期和今天待发射信息 */}
        {!loading && !error && (
          <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-white/10">
            {/* 当前日期 */}
            <div className="flex items-center gap-1.5 text-sm">
              <Calendar className="w-4 h-4 text-blue-300" />
              <span className="text-blue-200">当前日期:</span>
              <span className="font-semibold">{new Date().toLocaleDateString('zh-CN')}</span>
            </div>
            {/* 今天待发射的火箭 */}
            <div className="flex items-center gap-1.5 text-sm">
              <Rocket className="w-4 h-4 text-blue-300" />
              <span className="text-blue-200">今天待发射:</span>
              <span className="font-semibold">
                {filteredLaunches.filter(launch => {
                  const launchDate = new Date(launch.net).toLocaleDateString('zh-CN');
                  const today = new Date().toLocaleDateString('zh-CN');
                  return launchDate === today && launch.status?.abbrev !== 'Success' && launch.status?.abbrev !== 'Failure';
                }).length > 0 ? '有' : '无'}
              </span>
            </div>
          </div>
        )}
        </div>
      </header>

      {/* 筛选栏 */}
      <FilterBar
        countries={countries}
        companies={companies}
        selectedCountry={selectedCountry}
        selectedCompany={selectedCompany}
        selectedCommercial={selectedCommercial}
        selectedTimeRange={selectedTimeRange}
        selectedStartDate={selectedStartDate}
        selectedEndDate={selectedEndDate}
        onCountryChange={setSelectedCountry}
        onCompanyChange={setSelectedCompany}
        onCommercialChange={setSelectedCommercial}
        onTimeRangeChange={handleTimeRangeChange}
        onStartDateChange={setSelectedStartDate}
        onEndDateChange={setSelectedEndDate}
        onReset={handleReset}
      />

      {/* 主内容区 */}
      <main className="px-4 py-4">
        {/* Tab 组件 */}
        <Tabs defaultValue="launches" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="launches" className="flex items-center gap-2">
              <List className="w-4 h-4" />
              火箭信息
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              统计分析
            </TabsTrigger>
          </TabsList>

          {/* 火箭信息 Tab 页 */}
          <TabsContent value="launches" className="space-y-4">
            {/* 加载状态 */}
            {loading && <LoadingState />}

            {/* 错误状态 */}
            {error && !loading && (
              <ErrorState 
                error={error} 
                onRetry={refresh} 
              />
            )}

            {/* 空状态 */}
            {!loading && !error && filteredLaunches.length === 0 && (
              <EmptyState 
                message={
                  selectedCountry || selectedCompany || selectedCommercial !== null
                    ? '没有符合当前筛选条件的发射记录，请尝试调整筛选条件。'
                    : '该时间段内暂无发射记录。'
                } 
              />
            )}

            {/* 发射卡片列表 */}
            {!loading && !error && filteredLaunches.length > 0 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  {filteredLaunches.map((launch) => (
                    <LaunchCard key={launch.id} launch={launch} />
                  ))}
                </div>

                {/* 加载更多 */}
                {hasMore && (
                  <div className="pt-4">
                    <button
                      onClick={loadMore}
                      disabled={loadingMore}
                      className="w-full py-3 bg-white border border-gray-200 rounded-xl text-gray-600 font-medium hover:bg-gray-50 hover:border-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loadingMore ? (
                        <LoadingMore />
                      ) : (
                        '加载更多'
                      )}
                    </button>
                  </div>
                )}

                {/* 已加载全部 */}
                {!hasMore && filteredLaunches.length > 0 && (
                  <div className="text-center py-6 text-gray-400 text-sm">
                    已加载全部 {filteredLaunches.length} 条记录
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* 统计分析 Tab 页 */}
          <TabsContent value="stats" className="space-y-4">
            <StatsDashboard launches={allLaunches} loading={loading} />
          </TabsContent>
        </Tabs>
      </main>

      {/* 返回顶部按钮 */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-all hover:scale-110 z-40"
          aria-label="返回顶部"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="px-4 py-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-2 text-gray-500">
              <Rocket className="w-5 h-5" />
              <span className="font-medium">全球火箭发射信息查询</span>
            </div>
            <p className="text-sm text-gray-400">
              数据来源: <a href="https://ll.thespacedevs.com/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Launch Library 2</a>
            </p>
            <p className="text-xs text-gray-400">
              火箭图片: <a href="https://github.com/zhaoxuexuan/RocketImages" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">RocketImages</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
