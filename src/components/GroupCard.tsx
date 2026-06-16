import { useState } from 'react';
import type { Group } from '../api/groups';

interface GroupCardProps {
  group: Group;
}

export default function GroupCard({ group }: GroupCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(group.gid);
      setCopied(true);
      setTimeout(() => setCopied(false), 500);
    } catch {
      // clipboard API not available
    }
  };

  const hasUrl = group.url !== null && group.url !== '';

  return (
    <div className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
      <div className="rounded border border-gray-200 bg-white h-full">
        <h4 className="bg-blue-600 text-white px-4 py-3 rounded-t text-sm font-semibold">
          {group.name}
        </h4>
        <div className="px-4 py-3">
          <h6 className="text-sm font-bold text-gray-800">{group.gid}</h6>
          <p
            className="text-sm text-gray-600 mt-1"
            style={{ whiteSpace: 'pre-line' }}
          >
            {group.desc}
          </p>
          <div className="mt-2">
            {hasUrl && (
              <a
                href={group.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mr-1 mb-1 px-3 py-1 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
              >
                一键加群
              </a>
            )}
            <button
              onClick={handleCopy}
              className="inline-block mb-1 px-3 py-1 text-sm text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
            >
              {copied ? '复制成功' : '复制群号'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
