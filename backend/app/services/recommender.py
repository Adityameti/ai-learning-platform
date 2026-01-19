from typing import Dict, List
from pydantic import BaseModel

class LearningItem(BaseModel):
    id: str
    title: str
    type: str
    effort_hours: float
    expected_gain: Dict[str, float]

# Dynamic learning path generator (demo)

def dynamic_learning_path(gaps: Dict[str, float], project_need: Dict[str, float]) -> List[LearningItem]:
    items: List[LearningItem] = []
    combined = {**project_need, **gaps}
    idx = 1
    for skill, need in sorted(combined.items(), key=lambda kv: kv[1], reverse=True):
        if need <= 0.05: continue
        items.append(LearningItem(
            id=f"LP-{idx:03d}",
            title=f"Micro-project: {skill}",
            type="microproject",
            effort_hours=max(2.0, 10.0*need),
            expected_gain={skill: min(1.0, need)}
        ))
        idx += 1
        if idx>10: break
    return items
