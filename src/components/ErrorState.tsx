import { AlertCircle, RefreshCw, WifiOff, Satellite } from 'lucide-react';

interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  const isNetworkError = error.includes('网络') || error.includes('连接') || error.includes('timeout') || error.includes('fetch');
  
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="bg-red-50 p-6 rounded-2xl border border-red-100 max-w-md w-full text-center">
        <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          {isNetworkError ? (
            <WifiOff className="w-8 h-8 text-red-500" />
          ) : (
            <AlertCircle className="w-8 h-8 text-red-500" />
          )}
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          {isNetworkError ? '网络连接失败' : '数据加载失败'}
        </h3>
        
        <p className="text-sm text-gray-600 mb-6">
          {isNetworkError 
            ? '无法连接到 Launch Library 2 API，请检查网络连接后重试。'
            : error}
        </p>
        
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          重新加载
        </button>
      </div>
    </div>
  );
}

export function EmptyState({ message = '没有找到匹配的发射记录' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 max-w-md w-full text-center">
        <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Satellite className="w-8 h-8 text-gray-400" />
        </div>
        
        <h3 className="text-lg font-bold text-gray-700 mb-2">
          暂无数据
        </h3>
        
        <p className="text-sm text-gray-500">
          {message}
        </p>
      </div>
    </div>
  );
}
