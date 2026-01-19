from .agent_base import AgentBase

class AIAssessmentAgent(AgentBase):
    def assess(self, resume_text: str, quiz):
        t = (resume_text or '').lower()
        skills = {
            'python': 0.7 if 'python' in t else 0.3,
            'fastapi': 0.6 if 'fastapi' in t else 0.2,
            'react': 0.6 if 'react' in t else 0.2,
            'sql': 0.6 if 'sql' in t else 0.2,
            'llm': 0.6 if 'llm' in t or 'gpt' in t else 0.2,
        }
        if quiz and quiz.get('q1') == 'a': skills['python'] = max(skills['python'], 0.8)
        if quiz and quiz.get('q2') == 'c': skills['react'] = max(skills['react'], 0.7)
        return skills
