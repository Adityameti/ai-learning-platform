class AgentBase:
    def __init__(self, provider: str = 'openai', api_key: str = ''):
        self.provider = provider
        self.api_key = api_key
    def call(self, prompt: str):
        return {'text': f'[stub-{self.provider}] ' + prompt[:60]}
