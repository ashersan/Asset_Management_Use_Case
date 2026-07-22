export type SceneMeta = {
  id: string;
  path: string;
  code: string;
  title: string;
  track: "A" | "B";
  client: string;
};

export const scenes: SceneMeta[] = [
  { id: "a1", path: "/a1", code: "A1", title: "RM Home — inheritance signal surfaces", track: "A", client: "Michael Thompson" },
  { id: "a2", path: "/a2", code: "A2", title: "Meeting Prep Room", track: "A", client: "Michael Thompson" },
  { id: "a3", path: "/a3", code: "A3", title: "Deployment planner & yield", track: "A", client: "Michael Thompson" },
  { id: "a3-5", path: "/a3-5", code: "A3.5", title: "529 education planning", track: "A", client: "Michael Thompson" },
  { id: "a4", path: "/a4", code: "A4", title: "Post-meeting wrap & segment upgrade", track: "A", client: "Michael Thompson" },
  { id: "a5", path: "/a5", code: "A5", title: "Mobile alert · tax-loss harvest", track: "A", client: "Michael Thompson" },
  { id: "b1", path: "/b1", code: "B1", title: "RM Home — retention risk", track: "B", client: "Susan Chen" },
  { id: "b2", path: "/b2", code: "B2", title: "Meeting Prep · retirement", track: "B", client: "Susan Chen" },
  { id: "b3", path: "/b3", code: "B3", title: "Reallocation & AAPL tax-lot", track: "B", client: "Susan Chen" },
  { id: "b4", path: "/b4", code: "B4", title: "Post-meeting wrap & retention flag flip", track: "B", client: "Susan Chen" },
  { id: "b5", path: "/b5", code: "B5", title: "Mobile alert · CPI · re-ladder", track: "B", client: "Susan Chen" },
];

export function sceneById(id: string): SceneMeta {
  const s = scenes.find((x) => x.id === id);
  if (!s) throw new Error(`unknown scene ${id}`);
  return s;
}
