class EvolutionEngine:
    def __init__(self): self.history=[]
    def update(self, demands):
        trend={}
        for d in demands:
            for s,l in (d or {}).items(): trend[s]=trend.get(s,0)+l
        self.history.append({'trend':trend});
        return {'top_skills': sorted(trend.items(), key=lambda kv: kv[1], reverse=True)[:5]}
EVOLUTION = EvolutionEngine()
