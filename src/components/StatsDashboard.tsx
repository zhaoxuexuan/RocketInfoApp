import { useState } from 'react';
import { PieChart, Pie, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import type { Launch } from '@/types/launch';
import { countryCodeMap, companyNameMap } from '@/types/launch';

interface StatsDashboardProps {
  launches: Launch[];
  loading: boolean;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#ff7300'];

export function StatsDashboard({ launches, loading }: StatsDashboardProps) {
  const [chartType, setChartType] = useState<'pie' | 'bar' | 'line'>('pie');
  const [statsType, setStatsType] = useState<'status' | 'country' | 'company' | 'year'>('status');

  // 计算发射状态统计
  const calculateStatusStats = () => {
    const statusMap = new Map<string, number>();
    const statusMapChinese = new Map<string, string>([
      ['Success', '成功'],
      ['Failure', '失败'],
      ['Partial Failure', '部分失败'],
      ['Unknown', '未知']
    ]);
    
    launches.forEach(launch => {
      const status = launch.status?.abbrev || 'Unknown';
      statusMap.set(status, (statusMap.get(status) || 0) + 1);
    });
    
    return Array.from(statusMap.entries()).map(([name, value]) => ({
      name: statusMapChinese.get(name) || name,
      value
    }));
  };

  // 计算国家统计
  const calculateCountryStats = () => {
    const countryMap = new Map<string, number>();
    
    launches.forEach(launch => {
      const country = launch.pad?.country_code || launch.pad?.location?.country_code || 'Unknown';
      countryMap.set(country, (countryMap.get(country) || 0) + 1);
    });
    
    return Array.from(countryMap.entries()).map(([name, value]) => ({
      name: countryCodeMap[name] || name,
      value
    })).sort((a, b) => b.value - a.value).slice(0, 10); // 只显示前10个国家
  };

  // 计算公司统计
  const calculateCompanyStats = () => {
    const companyMap = new Map<string, number>();
    
    launches.forEach(launch => {
      const company = launch.launch_service_provider?.name || 'Unknown';
      companyMap.set(company, (companyMap.get(company) || 0) + 1);
    });
    
    return Array.from(companyMap.entries()).map(([name, value]) => ({
      name: companyNameMap[name] || name,
      value
    })).sort((a, b) => b.value - a.value).slice(0, 10); // 只显示前10个公司
  };

  // 计算年份统计
  const calculateYearStats = () => {
    const yearMap = new Map<string, number>();
    
    launches.forEach(launch => {
      const year = launch.net?.split('-')[0] || 'Unknown';
      yearMap.set(year, (yearMap.get(year) || 0) + 1);
    });
    
    return Array.from(yearMap.entries())
      .map(([name, value]) => ({
        name,
        value
      }))
      .filter(item => item.name !== 'Unknown')
      .sort((a, b) => parseInt(a.name) - parseInt(b.name));
  };

  // 获取当前统计数据
  const getCurrentStats = () => {
    switch (statsType) {
      case 'status':
        return calculateStatusStats();
      case 'country':
        return calculateCountryStats();
      case 'company':
        return calculateCompanyStats();
      case 'year':
        return calculateYearStats();
      default:
        return [];
    }
  };

  // 渲染饼图
  const renderPieChart = () => {
    const data = getCurrentStats();
    
    // 处理标签文本，确保不会过长
    const getLabel = (name: string, percent: number) => {
      // 对于较长的标签，只显示百分比
      if (name.length > 10) {
        return `${(percent * 100).toFixed(0)}%`;
      }
      return `${name} ${(percent * 100).toFixed(0)}%`;
    };
    
    return (
      <ResponsiveContainer width="100%" height={350}>
        <PieChart margin={{ top: 20, right: 30, left: 30, bottom: 60 }}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => <text fontSize={12}>{getLabel(name, percent)}</text>}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name) => [`${value} 次`, `${name}`]} />
          <Legend layout="horizontal" verticalAlign="bottom" align="center" />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  // 渲染柱状图
  const renderBarChart = () => {
    const data = getCurrentStats();
    
    return (
      <ResponsiveContainer width="100%" height={450}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 30, bottom: 80 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
          <YAxis />
          <Tooltip formatter={(value) => [`${value} 次`, '发射次数']} />
          <Legend />
          <Bar dataKey="value" name="发射次数">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  };

  // 渲染折线图
  const renderLineChart = () => {
    const data = getCurrentStats();
    
    return (
      <ResponsiveContainer width="100%" height={450}>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 30, bottom: 80 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
          <YAxis />
          <Tooltip formatter={(value) => [`${value} 次`, '发射次数']} />
          <Legend />
          <Line type="monotone" dataKey="value" name="发射次数" stroke="#8884d8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  };

  // 渲染图表
  const renderChart = () => {
    if (loading) {
      return <div className="flex justify-center items-center h-80">加载中...</div>;
    }

    if (launches.length === 0) {
      return <div className="flex justify-center items-center h-80">暂无数据</div>;
    }

    switch (chartType) {
      case 'pie':
        return renderPieChart();
      case 'bar':
        return renderBarChart();
      case 'line':
        return renderLineChart();
      default:
        return renderPieChart();
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
      {/* 标题 */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-700">统计分析</h2>
        
        {/* 图表类型选择 */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-600">图表类型:</span>
          <div className="flex bg-gray-100 rounded-lg p-0.5">
            <button
              onClick={() => setChartType('pie')}
              className={`px-2 py-0.5 text-xs rounded-md ${chartType === 'pie' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
            >
              饼图
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`px-2 py-0.5 text-xs rounded-md ${chartType === 'bar' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
            >
              柱状图
            </button>
            <button
              onClick={() => setChartType('line')}
              className={`px-2 py-0.5 text-xs rounded-md ${chartType === 'line' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
            >
              折线图
            </button>
          </div>
        </div>
      </div>

      {/* 统计类型选择 */}
      <div className="flex items-center gap-1 mb-4 overflow-x-auto">
        <span className="text-xs text-gray-600 whitespace-nowrap">统计维度:</span>
        <div className="flex bg-gray-100 rounded-lg p-0.5">
          <button
            onClick={() => setStatsType('status')}
            className={`px-2 py-0.5 text-xs rounded-md ${statsType === 'status' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'} whitespace-nowrap`}
          >
            发射状态
          </button>
          <button
            onClick={() => setStatsType('country')}
            className={`px-2 py-0.5 text-xs rounded-md ${statsType === 'country' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'} whitespace-nowrap`}
          >
            国家分布
          </button>
          <button
            onClick={() => setStatsType('company')}
            className={`px-2 py-0.5 text-xs rounded-md ${statsType === 'company' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'} whitespace-nowrap`}
          >
            企业分布
          </button>
          <button
            onClick={() => setStatsType('year')}
            className={`px-2 py-0.5 text-xs rounded-md ${statsType === 'year' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'} whitespace-nowrap`}
          >
            年份趋势
          </button>
        </div>
      </div>

      {/* 图表 */}
      <div className="mt-4">
        {renderChart()}
      </div>

      {/* 统计数据 */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-500">总发射次数</div>
          <div className="text-xl font-semibold text-gray-800">{launches.length}</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-500">成功次数</div>
          <div className="text-xl font-semibold text-green-600">{launches.filter(l => l.status?.abbrev === 'Success').length}</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-500">失败次数</div>
          <div className="text-xl font-semibold text-red-600">{launches.filter(l => l.status?.abbrev === 'Failure' || l.status?.abbrev === 'Partial Failure').length}</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-500">参与国家数</div>
          <div className="text-xl font-semibold text-blue-600">{new Set(launches.map(l => l.pad?.country_code || l.pad?.location?.country_code).filter(Boolean)).size}</div>
        </div>
      </div>
    </div>
  );
}
