export interface blogTypeDummyApi {
  id: number;
  title: string;
  body: string;
}

export default function BlogComponentDummyApi({ id, title, body }: blogTypeDummyApi) {
  return (
    <div className="flex justify-center p-6">
      
      <div className="w-96 bg-white dark:bg-slate-700 border border-gray-300 dark:border-gray-600 rounded-lg p-5 shadow-sm">
        
        {/* ID */}
        <p className="text-sm text-gray-500 mb-2">
          ID: {id}
        </p>

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
          {title}
        </h2>

        {/* Body */}
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          {body}
        </p>

      </div>
      
    </div>
  );
}