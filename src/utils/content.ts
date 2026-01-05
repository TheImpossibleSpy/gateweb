import { getCollection } from 'astro:content';

export type SyllabusNode = {
  title: string;
  slug: string;
  type: 'section' | 'subject' | 'topic' | 'subtopic';
  order: number;
  children: SyllabusNode[];
  isIndex: boolean;
};

export async function getSyllabusTree(): Promise<SyllabusNode[]> {
  const allEntries = await getCollection('syllabus');
  const tree: SyllabusNode[] = [];

  // Helper to find or create a node at a specific path
  const findOrCreateNode = (
    pathParts: string[],
    parentList: SyllabusNode[],
    entry: any
  ) => {
    const currentPart = pathParts[0];
    const remainingParts = pathParts.slice(1);

    // Check if node exists
    let node = parentList.find((n) => n.slug.endsWith(`/${currentPart}`) || n.slug === currentPart);

    if (!node) {
      // If we are at the last part, this is the file itself
      // If there are remaining parts, this is a folder (which might not have an index file yet, or we haven't processed it)
      // However, for structure, we use the path.
      // Note: In Astro content collections, slugs are like 'folder/subfolder/file'.

      // We need to be careful. The entry itself provides the metadata.
      // If we are just building the structure, we can't fully know the title of intermediate folders unless they have an index file.
      // But based on our design, every folder SHOULD have an index file.

      // Let's rely on processing the actual entries.
      // If 'index' is in the slug (e.g., 'math/index'), it represents the 'math' folder.
      return;
    }
  };

  // Better approach: Sort by slug depth, then process.
  // Actually, let's map all entries to objects, then build tree.

  const nodes = allEntries.map(entry => {
    const slugParts = entry.slug.split('/');
    const isIndex = slugParts[slugParts.length - 1] === 'index';

    // Clean slug for hierarchy: remove '/index' if present
    const cleanSlug = isIndex
       ? slugParts.slice(0, -1).join('/')
       : entry.slug;

    // Display slug (URL path):
    // If it's index, the URL is just the folder path.
    // If it's a file, it's the file path.
    const urlSlug = cleanSlug;

    return {
      title: entry.data.title,
      slug: urlSlug,
      type: entry.data.type,
      order: entry.data.order,
      rawSlug: entry.slug,
      isIndex,
      depth: cleanSlug.split('/').length,
      children: [] as SyllabusNode[],
    };
  });

  // Sort by depth (shallowest first) to ensure parents exist before children
  // And by order within same depth
  nodes.sort((a, b) => a.depth - b.depth || a.order - b.order);

  const nodeMap = new Map<string, any>();

  // Pass 1: Register all nodes in a map
  nodes.forEach(node => {
      // If root level (empty slug can happen if file is just 'index.md' at root of collection?)
      // Our collection is in 'src/content/syllabus'.
      // 'engineering-mathematics/index.md' -> slug: 'engineering-mathematics/index' -> cleanSlug: 'engineering-mathematics'
      nodeMap.set(node.slug, node);
  });

  // Pass 2: Build Tree
  nodes.forEach(node => {
      if (node.slug === '') return; // Root?

      const parts = node.slug.split('/');
      if (parts.length === 1) {
          // Top level
          tree.push(node);
      } else {
          // Find parent
          const parentSlug = parts.slice(0, -1).join('/');
          const parent = nodeMap.get(parentSlug);
          if (parent) {
              parent.children.push(node);
              // Sort children by order
              parent.children.sort((a: any, b: any) => a.order - b.order);
          } else {
              // Parent doesn't exist (maybe missing index file), add to root as fallback or handle error
              // For now, add to root
              console.warn(`Orphan node found: ${node.slug}. Parent ${parentSlug} missing.`);
              tree.push(node);
          }
      }
  });

  // Final sort of root
  tree.sort((a, b) => a.order - b.order);

  return tree;
}
