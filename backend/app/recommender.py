import re
from .db import load_destinations

INTERESTS = {
    "beach": r"beach|coast|swim|snorkel|sea\b", "hiking": r"hik|trek|climb|mountain",
    "culture": r"cultur|temple|buddhis|pilgrim", "history": r"histor|ancient|heritage|ruin|fort",
    "wildlife": r"wildlife|safari|elephant|leopard", "nature": r"nature|garden|forest|waterfall|scenic",
    "surfing": r"surf",
}
BUDGETS = {"low": r"budget|cheap|afford|backpack", "medium": r"mid[- ]?range|moderate", "high": r"luxur|premium"}

def find_relevant(message: str, previous: list[str], limit: int = 6) -> list[dict]:
    docs = load_destinations()

    def score(d: dict, text: str) -> int:
        total = 5 if d["name"].lower() in text else 0
        total += 4 if d["district"].lower() in text else 0
        total += sum(3 for c in d["categories"] if re.search(INTERESTS.get(c, c), text))
        total += 2 if re.search(BUDGETS[d["budget"]], text) else 0
        return total

    now, before = message.lower(), " ".join(previous[-2:]).lower()
    # The current message outweighs earlier ones, which resolve follow-ups like "anything cheaper there?"
    ranked = sorted(docs, key=lambda d: (score(d, now) * 3 + score(d, before)), reverse=True)
    return ranked[:limit]
