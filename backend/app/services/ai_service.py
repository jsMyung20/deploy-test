def generate_reply(message: str) -> str:
    if not message:
        return "메시지를 입력해주세요!"

    return f"안녕하세요! '{message}'에 대한 답변입니다 😄"