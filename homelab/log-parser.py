import json
from pathlib import Path

input_path = Path("events.json")
output_path = Path("evidence/high-severity.json")

if not input_path.exists():
    raise SystemExit("events.json not found")

with input_path.open("r", encoding="utf-8") as source:
    events = json.load(source)

alerts = [
    event for event in events
    if isinstance(event, dict) and event.get("severity", "").lower() == "high"
]

output_path.parent.mkdir(parents=True, exist_ok=True)
with output_path.open("w", encoding="utf-8") as destination:
    json.dump(alerts, destination, indent=2)

print(f"Found {len(alerts)} high-severity event(s)")
print(f"Evidence saved to {output_path}")
