class SkillGraph:
    def __init__(self): self.edges = {}
    def link(self, a, b, w=1.0): self.edges.setdefault(a, []).append((b,w))
    def neighbors(self, a): return self.edges.get(a, [])

SKILL_GRAPH = SkillGraph()
for a,b,w in [('python','fastapi',0.8),('python','pandas',0.7),('react','typescript',0.8),('llm','rag',0.8)]:
    SKILL_GRAPH.link(a,b,w)
