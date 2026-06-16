export interface Group {
  name: string;
  gid: string;
  desc: string;
  url: string | null;
}

export async function getGroups(): Promise<Group[]> {
  const res = await fetch('/data/groups.json');
  if (!res.ok) {
    throw new Error(`Failed to fetch groups: ${res.status}`);
  }
  return res.json();
}
