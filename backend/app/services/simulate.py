SAMPLE_TASKS = {
  'TASK-API-001': {
    'title': 'Build a REST endpoint for scoring submissions',
    'skills': {'python':0.6,'fastapi':0.5,'testing':0.4},
    'rubric': {'correctness':0.5,'design':0.3,'tests':0.2}
  },
  'TASK-FE-002': {
    'title': 'Implement a React dashboard card with filters',
    'skills': {'react':0.6,'typescript':0.4,'uiux':0.3},
    'rubric': {'functionality':0.5,'readability':0.3,'accessibility':0.2}
  }
}

def auto_score(task_id: str, submission_text: str):
    task = SAMPLE_TASKS.get(task_id)
    if not task:
        return {'score': 0.0, 'rubric': {}}
    rub = task['rubric']; txt = (submission_text or '').lower()
    score = 0.0; details = {}
    for k,w in rub.items():
        if k in ('correctness','functionality'): s = 1.0 if ('api' in txt or 'render' in txt) else 0.5
        elif k in ('design','readability'): s = 1.0 if ('clean' in txt or 'modular' in txt) else 0.6
        else: s = 1.0 if ('test' in txt or 'aria' in txt) else 0.4
        details[k] = round(s,2); score += s*w
    return {'score': round(score,2), 'rubric': details}
