import type { Launch } from '@/types/launch';
import { 
  formatLocalDate, 
  formatUTCDate, 
  getCountryName, 
  getCompanyName,
  getRocketImageUrl,
  isFirstFlight,
  isCommercialRocket,
  getStatusStyle,
  getStatusText,
  truncateText,
} from '@/lib/utils';
import { Rocket, MapPin, Building2, Calendar, Globe, Info, Sparkles, Briefcase } from 'lucide-react';

interface LaunchCardProps {
  launch: Launch;
}

export function LaunchCard({ launch }: LaunchCardProps) {
  const rocketName = launch.rocket?.configuration?.full_name || launch.rocket?.configuration?.name || '未知火箭';
  const rocketFamily = launch.rocket?.configuration?.family || '';
  const countryCode = launch.pad?.country_code || launch.pad?.location?.country_code || 'UNK';
  const countryName = getCountryName(countryCode);
  const companyName = launch.launch_service_provider?.name || '未知企业';
  const companyNameCN = getCompanyName(companyName);
  const providerType = launch.launch_service_provider?.type || '未知';
  
  const localTime = formatLocalDate(launch.net);
  const utcTime = formatUTCDate(launch.net);
  
  const statusAbbrev = launch.status?.abbrev || 'Unknown';
  const statusStyle = getStatusStyle(statusAbbrev);
  const statusText = getStatusText(statusAbbrev);
  
  const missionName = launch.mission?.name || '未知任务';
  const missionDesc = launch.mission?.description || '';
  const orbitName = launch.mission?.orbit?.name || '';
  const orbitAbbrev = launch.mission?.orbit?.abbrev || '';
  
  const isFirst = isFirstFlight(launch);
  const isCommercial = isCommercialRocket(launch);
  const isFailure = statusAbbrev?.toLowerCase() === 'failure' || statusAbbrev?.toLowerCase() === 'partial failure';
  
  const rocketImageUrl = getRocketImageUrl(rocketName, launch.image);
  
  return (
    <div 
      className={`
        relative bg-white rounded-2xl shadow-sm border-2 overflow-hidden
        transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5
        ${isFailure ? 'border-red-300 bg-red-50/30' : 'border-gray-100'}
      `}
    >
      {/* 首飞标签 */}
      {isFirst && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
          <Sparkles className="w-3 h-3" />
          首飞
        </div>
      )}
      
      {/* 商业火箭标签 */}
      {isCommercial && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
          <Briefcase className="w-3 h-3" />
          商业
        </div>
      )}
      
      <div className="flex flex-col">
        {/* 火箭图片区域 */}
        <div className="relative h-40 bg-gradient-to-b from-slate-50 to-slate-100 flex items-center justify-center overflow-hidden">
          <img 
            src={rocketImageUrl}
            alt={rocketName}
            className="h-36 object-contain transition-transform duration-500 hover:scale-105"
            onError={(e) => {
              // 图片加载失败时显示占位符
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                const placeholder = document.createElement('div');
                placeholder.className = 'flex flex-col items-center justify-center text-gray-400';
                placeholder.innerHTML = `
                  <svg class="w-16 h-16 mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M12 2L12 22M12 2L8 6M12 2L16 6M8 14L12 18L16 14"/>
                  </svg>
                  <span class="text-sm">${rocketName}</span>
                `;
                parent.appendChild(placeholder);
              }
            }}
          />
        </div>
        
        {/* 内容区域 */}
        <div className="p-4 space-y-3">
          {/* 火箭名称 */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight">
              {rocketName}
            </h3>
            {rocketFamily && rocketFamily !== rocketName && (
              <p className="text-xs text-gray-500 mt-0.5">{rocketFamily} 系列</p>
            )}
          </div>
          
          {/* 状态标签 */}
          <div className="flex flex-wrap gap-2">
            <span className={`
              inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
              border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}
            `}>
              {statusText}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
              {providerType === 'Government' ? '政府' : providerType === 'Commercial' ? '商业' : providerType === 'Private' ? '民营' : providerType}
            </span>
          </div>
          
          {/* 发射时间 */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <span className="text-gray-700 font-medium">{localTime}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Globe className="w-4 h-4 text-indigo-500 flex-shrink-0" />
              <span className="text-gray-500">{utcTime}</span>
            </div>
          </div>
          
          {/* 分隔线 */}
          <div className="h-px bg-gray-100" />
          
          {/* 地点和企业 */}
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <span className="text-sm text-gray-700 font-medium">{countryName}</span>
                <p className="text-xs text-gray-500 truncate">
                  {launch.pad?.location?.name || launch.pad?.name || ''}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-purple-500 flex-shrink-0" />
              <span className="text-sm text-gray-700 truncate" title={companyName}>
                {companyNameCN}
              </span>
            </div>
          </div>
          
          {/* 任务信息 */}
          {missionName !== '未知任务' && (
            <>
              <div className="h-px bg-gray-100" />
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-800 truncate" title={missionName}>
                    {missionName}
                  </span>
                </div>
                
                {missionDesc && (
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {truncateText(missionDesc, 80)}
                  </p>
                )}
                
                {orbitAbbrev && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                      {orbitAbbrev}
                    </span>
                    <span className="text-xs text-gray-500">{orbitName}</span>
                  </div>
                )}
              </div>
            </>
          )}
          
          {/* 失败原因（如果有） */}
          {isFailure && launch.failreason && (
            <div className="mt-2 p-2.5 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-red-700 leading-relaxed">
                  {truncateText(launch.failreason, 100)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
