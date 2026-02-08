import { Loader2, Rocket } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = '正在加载发射数据...' }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping" />
        <div className="relative bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-full">
          <Rocket className="w-8 h-8 text-white animate-pulse" />
        </div>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-lg font-medium">{message}</span>
      </div>
      <p className="text-sm text-gray-400 mt-2">正在从 Launch Library 2 获取最新数据</p>
    </div>
  );
}

export function LoadingMore() {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="flex items-center gap-2 text-gray-500">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm">加载更多...</span>
      </div>
    </div>
  );
}
