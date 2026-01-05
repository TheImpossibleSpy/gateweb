import React, { useState } from 'react';
import { ChevronRight, ChevronDown, FileText, Folder, FolderOpen } from 'lucide-react';
import { cn } from '../../utils/cn';

interface NavNode {
  title: string;
  slug: string;
  type: string;
  children: NavNode[];
}

interface TreeNavProps {
  tree: NavNode[];
  currentSlug?: string;
}

const TreeNode = ({ node, level, currentSlug }: { node: NavNode; level: number; currentSlug?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  // Auto-expand if current page is inside this folder
  React.useEffect(() => {
    if (currentSlug && (currentSlug === node.slug || currentSlug.startsWith(node.slug + '/'))) {
        setIsOpen(true);
    }
  }, [currentSlug, node.slug]);

  const isActive = currentSlug === node.slug;

  return (
    <div className="select-none">
      <a
        href={`/${node.slug}`}
        className={cn(
            "flex items-center py-1.5 px-2 text-sm rounded-md transition-colors duration-150 cursor-pointer text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",
            isActive && "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 font-medium",
            level > 0 && "ml-4" // Indentation
        )}
        onClick={(e) => {
           // If it's a folder, we want to toggle expand AND navigate (since folders have content)
           // If user clicks the CHEVRON, only toggle. If clicks text, navigate.
           // Since this is a single 'a' tag, we default to navigate.
           // Let's rely on standard link behavior for navigation.
           // Expansion is handled via effect or separate toggle button.
        }}
      >
        <div
          role="button"
          className="p-0.5 mr-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
          onClick={(e) => {
            if (hasChildren) {
                e.preventDefault(); // Prevent navigation when clicking chevron specifically
                e.stopPropagation();
                setIsOpen(!isOpen);
            }
          }}
        >
             {hasChildren ? (
                isOpen ? <ChevronDown className="w-3 h-3 opacity-70" /> : <ChevronRight className="w-3 h-3 opacity-70" />
             ) : (
                <span className="w-3 h-3 block" /> // Spacer
             )}
        </div>

        {hasChildren ? (
            isOpen ? <FolderOpen className="w-4 h-4 mr-2 text-blue-500" /> : <Folder className="w-4 h-4 mr-2 text-blue-500" />
        ) : (
            <FileText className="w-4 h-4 mr-2 text-slate-400" />
        )}

        <span className="truncate">{node.title}</span>
      </a>

      {isOpen && hasChildren && (
        <div className="border-l border-slate-200 dark:border-slate-800 ml-[1.1rem]">
          {node.children.map((child) => (
            <TreeNode key={child.slug} node={child} level={level + 1} currentSlug={currentSlug} />
          ))}
        </div>
      )}
    </div>
  );
};

export default function TreeNav({ tree, currentSlug }: TreeNavProps) {
  return (
    <div className="p-2 space-y-0.5">
      {tree.map((node) => (
        <TreeNode key={node.slug} node={node} level={0} currentSlug={currentSlug} />
      ))}
    </div>
  );
}
